import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import VehicleForm from '../components/VehicleForm';
import type { Vehicle } from '../types/Vehicle';

const existingVehicle: Vehicle = {
  id: 1,
  brand: 'Renault',
  model: 'Clio',
  year: 2020,
  licensePlate: 'AB-123-CD',
  fuelType: 'Essence',
  mileage: 45000,
  status: 'Disponible',
};

describe('VehicleForm', () => {
  const onSubmit = vi.fn();
  const onCancel = vi.fn();

  beforeEach(() => {
    onSubmit.mockClear();
    onCancel.mockClear();
  });

  it('renders "Ajouter un véhicule" title for new form', () => {
    render(<VehicleForm onSubmit={onSubmit} onCancel={onCancel} />);
    expect(screen.getByText('Ajouter un véhicule')).toBeInTheDocument();
  });

  it('renders "Modifier le véhicule" title for edit form', () => {
    render(<VehicleForm initialData={existingVehicle} onSubmit={onSubmit} onCancel={onCancel} />);
    expect(screen.getByText('Modifier le véhicule')).toBeInTheDocument();
  });

  it('pre-fills form with initialData', () => {
    render(<VehicleForm initialData={existingVehicle} onSubmit={onSubmit} onCancel={onCancel} />);
    expect(screen.getByDisplayValue('Renault')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Clio')).toBeInTheDocument();
    expect(screen.getByDisplayValue('AB-123-CD')).toBeInTheDocument();
  });

  it('shows validation error when brand is empty on submit', async () => {
    render(<VehicleForm onSubmit={onSubmit} onCancel={onCancel} />);
    fireEvent.click(screen.getByText('Ajouter le véhicule'));
    await waitFor(() => {
      expect(screen.getByText('La marque est obligatoire')).toBeInTheDocument();
    });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows validation error when model is empty on submit', async () => {
    render(<VehicleForm onSubmit={onSubmit} onCancel={onCancel} />);
    // Fill brand but not model
    await userEvent.type(screen.getByLabelText('Marque *'), 'BMW');
    fireEvent.click(screen.getByText('Ajouter le véhicule'));
    await waitFor(() => {
      expect(screen.getByText('Le modèle est obligatoire')).toBeInTheDocument();
    });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows validation error when licensePlate is empty', async () => {
    render(<VehicleForm onSubmit={onSubmit} onCancel={onCancel} />);
    await userEvent.type(screen.getByLabelText('Marque *'), 'BMW');
    await userEvent.type(screen.getByLabelText('Modèle *'), 'X3');
    fireEvent.click(screen.getByText('Ajouter le véhicule'));
    await waitFor(() => {
      expect(screen.getByText("L'immatriculation est obligatoire")).toBeInTheDocument();
    });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('calls onSubmit with form data when valid', async () => {
    render(<VehicleForm onSubmit={onSubmit} onCancel={onCancel} />);
    await userEvent.type(screen.getByLabelText('Marque *'), 'BMW');
    await userEvent.type(screen.getByLabelText('Modèle *'), 'X3');
    await userEvent.type(screen.getByLabelText('Immatriculation *'), 'ZZ-999-ZZ');
    fireEvent.click(screen.getByText('Ajouter le véhicule'));
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ brand: 'BMW', model: 'X3', licensePlate: 'ZZ-999-ZZ' })
      );
    });
  });

  it('calls onCancel when cancel button is clicked', () => {
    render(<VehicleForm onSubmit={onSubmit} onCancel={onCancel} />);
    fireEvent.click(screen.getByText('Annuler'));
    expect(onCancel).toHaveBeenCalled();
  });

  it('clears validation error when field is corrected', async () => {
    render(<VehicleForm onSubmit={onSubmit} onCancel={onCancel} />);
    fireEvent.click(screen.getByText('Ajouter le véhicule'));
    await waitFor(() => {
      expect(screen.getByText('La marque est obligatoire')).toBeInTheDocument();
    });
    await userEvent.type(screen.getByLabelText('Marque *'), 'Toyota');
    await waitFor(() => {
      expect(screen.queryByText('La marque est obligatoire')).not.toBeInTheDocument();
    });
  });

  it('renders submit button with "Enregistrer les modifications" for edit mode', () => {
    render(<VehicleForm initialData={existingVehicle} onSubmit={onSubmit} onCancel={onCancel} />);
    expect(screen.getByText('Enregistrer les modifications')).toBeInTheDocument();
  });

  it('renders all fuel type options', () => {
    render(<VehicleForm onSubmit={onSubmit} onCancel={onCancel} />);
    expect(screen.getByRole('option', { name: 'Essence' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Diesel' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Électrique' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Hybride' })).toBeInTheDocument();
  });

  it('renders all status options', () => {
    render(<VehicleForm onSubmit={onSubmit} onCancel={onCancel} />);
    expect(screen.getByRole('option', { name: 'Disponible' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'En révision' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Loué' })).toBeInTheDocument();
  });
});
