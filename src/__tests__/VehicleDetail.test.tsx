import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import VehicleDetail from '../components/VehicleDetail';
import type { Vehicle } from '../types/Vehicle';

const mockVehicle: Vehicle = {
  id: 1,
  brand: 'Tesla',
  model: 'Model 3',
  year: 2022,
  licensePlate: 'IJ-789-KL',
  fuelType: 'Électrique',
  mileage: 18000,
  status: 'Disponible',
};

describe('VehicleDetail', () => {
  const onEdit = vi.fn();
  const onBack = vi.fn();
  const onDelete = vi.fn();

  beforeEach(() => {
    onEdit.mockClear();
    onBack.mockClear();
    onDelete.mockClear();
  });

  it('renders vehicle brand and model in heading', () => {
    render(<VehicleDetail vehicle={mockVehicle} onEdit={onEdit} onBack={onBack} onDelete={onDelete} />);
    expect(screen.getByText('Tesla Model 3')).toBeInTheDocument();
  });

  it('renders all vehicle details', () => {
    render(<VehicleDetail vehicle={mockVehicle} onEdit={onEdit} onBack={onBack} onDelete={onDelete} />);
    expect(screen.getByText('Tesla')).toBeInTheDocument();
    expect(screen.getByText('Model 3')).toBeInTheDocument();
    expect(screen.getByText('2022')).toBeInTheDocument();
    expect(screen.getByText('IJ-789-KL')).toBeInTheDocument();
    expect(screen.getByText('Électrique')).toBeInTheDocument();
    expect(screen.getByText('Disponible')).toBeInTheDocument();
  });

  it('calls onBack when back button is clicked', () => {
    render(<VehicleDetail vehicle={mockVehicle} onEdit={onEdit} onBack={onBack} onDelete={onDelete} />);
    fireEvent.click(screen.getByText('← Retour'));
    expect(onBack).toHaveBeenCalled();
  });

  it('calls onEdit when Modifier button is clicked', () => {
    render(<VehicleDetail vehicle={mockVehicle} onEdit={onEdit} onBack={onBack} onDelete={onDelete} />);
    fireEvent.click(screen.getByText('Modifier'));
    expect(onEdit).toHaveBeenCalledWith(1);
  });

  it('calls onDelete and onBack when delete is confirmed', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    render(<VehicleDetail vehicle={mockVehicle} onEdit={onEdit} onBack={onBack} onDelete={onDelete} />);
    fireEvent.click(screen.getByText('Supprimer'));
    expect(onDelete).toHaveBeenCalledWith(1);
    expect(onBack).toHaveBeenCalled();
  });

  it('does not call onDelete when delete is cancelled', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    render(<VehicleDetail vehicle={mockVehicle} onEdit={onEdit} onBack={onBack} onDelete={onDelete} />);
    fireEvent.click(screen.getByText('Supprimer'));
    expect(onDelete).not.toHaveBeenCalled();
  });
});
