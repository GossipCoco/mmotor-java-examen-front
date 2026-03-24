import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

beforeEach(() => {
  localStorage.clear();
});

describe('App integration', () => {
  it('renders the header with MMotor branding', () => {
    render(<App />);
    expect(screen.getByText('MMotor')).toBeInTheDocument();
  });

  it('renders the vehicle list by default', () => {
    render(<App />);
    expect(screen.getByText('Gestion des véhicules')).toBeInTheDocument();
  });

  it('navigates to the add form when clicking "+ Ajouter un véhicule"', () => {
    render(<App />);
    fireEvent.click(screen.getAllByText('+ Ajouter un véhicule')[0]);
    expect(screen.getByText('Ajouter un véhicule')).toBeInTheDocument();
  });

  it('navigates back to list after canceling the form', () => {
    render(<App />);
    fireEvent.click(screen.getAllByText('+ Ajouter un véhicule')[0]);
    fireEvent.click(screen.getByText('Annuler'));
    expect(screen.getByText('Gestion des véhicules')).toBeInTheDocument();
  });

  it('adds a new vehicle and returns to list', async () => {
    render(<App />);
    fireEvent.click(screen.getAllByText('+ Ajouter un véhicule')[0]);
    await userEvent.type(screen.getByLabelText('Marque *'), 'Audi');
    await userEvent.type(screen.getByLabelText('Modèle *'), 'A4');
    await userEvent.type(screen.getByLabelText('Immatriculation *'), 'AA-111-BB');
    fireEvent.click(screen.getByText('Ajouter le véhicule'));
    await waitFor(() => {
      expect(screen.getByText('Gestion des véhicules')).toBeInTheDocument();
    });
    expect(screen.getByText('Audi A4')).toBeInTheDocument();
  });

  it('navigates to vehicle detail when clicking "Détails"', () => {
    render(<App />);
    fireEvent.click(screen.getAllByText('Détails')[0]);
    expect(screen.getByText('← Retour')).toBeInTheDocument();
  });

  it('navigates back to list from detail', () => {
    render(<App />);
    fireEvent.click(screen.getAllByText('Détails')[0]);
    fireEvent.click(screen.getByText('← Retour'));
    expect(screen.getByText('Gestion des véhicules')).toBeInTheDocument();
  });

  it('navigates to edit form from detail', () => {
    render(<App />);
    fireEvent.click(screen.getAllByText('Détails')[0]);
    fireEvent.click(screen.getByText('Modifier'));
    expect(screen.getByText('Modifier le véhicule')).toBeInTheDocument();
  });

  it('deletes a vehicle from the list', async () => {
    render(<App />);
    const deleteButtons = screen.getAllByText('Supprimer');
    const firstCard = screen.getAllByRole('heading', { level: 3 })[0];
    const vehicleName = firstCard.textContent;
    fireEvent.click(deleteButtons[0]);
    await waitFor(() => {
      expect(screen.queryByText(vehicleName!)).not.toBeInTheDocument();
    });
  });

  it('navigates to header "Liste des véhicules" link', () => {
    render(<App />);
    fireEvent.click(screen.getAllByText('+ Ajouter un véhicule')[0]);
    fireEvent.click(screen.getByText('Liste des véhicules'));
    expect(screen.getByText('Gestion des véhicules')).toBeInTheDocument();
  });

  it('filters vehicles by search query', async () => {
    render(<App />);
    const searchInput = screen.getByRole('textbox');
    await userEvent.type(searchInput, 'Renault');
    await waitFor(() => {
      expect(screen.getByText('Renault Clio')).toBeInTheDocument();
    });
  });
});
