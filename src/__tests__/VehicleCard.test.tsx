import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import VehicleCard from '../components/VehicleCard';
import type { Vehicle } from '../types/Vehicle';

const mockVehicle: Vehicle = {
  id: 1,
  brand: 'Renault',
  model: 'Clio',
  year: 2020,
  licensePlate: 'AB-123-CD',
  fuelType: 'Essence',
  mileage: 45000,
  status: 'Disponible',
};

describe('VehicleCard', () => {
  const onView = vi.fn();
  const onEdit = vi.fn();
  const onDelete = vi.fn();

  beforeEach(() => {
    onView.mockClear();
    onEdit.mockClear();
    onDelete.mockClear();
  });

  it('renders vehicle brand and model', () => {
    render(<VehicleCard vehicle={mockVehicle} onView={onView} onEdit={onEdit} onDelete={onDelete} />);
    expect(screen.getByText('Renault Clio')).toBeInTheDocument();
  });

  it('renders vehicle status badge', () => {
    render(<VehicleCard vehicle={mockVehicle} onView={onView} onEdit={onEdit} onDelete={onDelete} />);
    expect(screen.getByText('Disponible')).toBeInTheDocument();
  });

  it('renders vehicle year', () => {
    render(<VehicleCard vehicle={mockVehicle} onView={onView} onEdit={onEdit} onDelete={onDelete} />);
    expect(screen.getByText('2020')).toBeInTheDocument();
  });

  it('renders vehicle license plate', () => {
    render(<VehicleCard vehicle={mockVehicle} onView={onView} onEdit={onEdit} onDelete={onDelete} />);
    expect(screen.getByText('AB-123-CD')).toBeInTheDocument();
  });

  it('renders vehicle fuel type', () => {
    render(<VehicleCard vehicle={mockVehicle} onView={onView} onEdit={onEdit} onDelete={onDelete} />);
    expect(screen.getByText('Essence')).toBeInTheDocument();
  });

  it('calls onView when "Détails" is clicked', () => {
    render(<VehicleCard vehicle={mockVehicle} onView={onView} onEdit={onEdit} onDelete={onDelete} />);
    fireEvent.click(screen.getByText('Détails'));
    expect(onView).toHaveBeenCalledWith(1);
  });

  it('calls onEdit when "Modifier" is clicked', () => {
    render(<VehicleCard vehicle={mockVehicle} onView={onView} onEdit={onEdit} onDelete={onDelete} />);
    fireEvent.click(screen.getByText('Modifier'));
    expect(onEdit).toHaveBeenCalledWith(1);
  });

  it('calls onDelete when "Supprimer" is clicked', () => {
    render(<VehicleCard vehicle={mockVehicle} onView={onView} onEdit={onEdit} onDelete={onDelete} />);
    fireEvent.click(screen.getByText('Supprimer'));
    expect(onDelete).toHaveBeenCalledWith(1);
  });

  it('shows "En révision" status correctly', () => {
    const reviewVehicle = { ...mockVehicle, status: 'En révision' as const };
    render(<VehicleCard vehicle={reviewVehicle} onView={onView} onEdit={onEdit} onDelete={onDelete} />);
    expect(screen.getByText('En révision')).toBeInTheDocument();
  });

  it('shows "Loué" status correctly', () => {
    const rentedVehicle = { ...mockVehicle, status: 'Loué' as const };
    render(<VehicleCard vehicle={rentedVehicle} onView={onView} onEdit={onEdit} onDelete={onDelete} />);
    expect(screen.getByText('Loué')).toBeInTheDocument();
  });

  it('renders the data-testid attribute', () => {
    render(<VehicleCard vehicle={mockVehicle} onView={onView} onEdit={onEdit} onDelete={onDelete} />);
    expect(screen.getByTestId('vehicle-card-1')).toBeInTheDocument();
  });
});
