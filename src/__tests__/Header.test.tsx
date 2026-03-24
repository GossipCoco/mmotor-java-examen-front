import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../components/Header';

describe('Header', () => {
  const mockNavigate = vi.fn();

  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('renders the MMotor title', () => {
    render(<Header onNavigate={mockNavigate} />);
    expect(screen.getByText('MMotor')).toBeInTheDocument();
  });

  it('renders the navigation buttons', () => {
    render(<Header onNavigate={mockNavigate} />);
    expect(screen.getByText('Liste des véhicules')).toBeInTheDocument();
    expect(screen.getByText('+ Ajouter un véhicule')).toBeInTheDocument();
  });

  it('calls onNavigate with "list" when clicking the list button', () => {
    render(<Header onNavigate={mockNavigate} />);
    fireEvent.click(screen.getByText('Liste des véhicules'));
    expect(mockNavigate).toHaveBeenCalledWith('list');
  });

  it('calls onNavigate with "add" when clicking the add button', () => {
    render(<Header onNavigate={mockNavigate} />);
    fireEvent.click(screen.getByText('+ Ajouter un véhicule'));
    expect(mockNavigate).toHaveBeenCalledWith('add');
  });

  it('calls onNavigate with "list" when clicking the brand', () => {
    render(<Header onNavigate={mockNavigate} />);
    fireEvent.click(screen.getByText('MMotor'));
    expect(mockNavigate).toHaveBeenCalledWith('list');
  });
});
