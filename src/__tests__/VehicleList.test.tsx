import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import VehicleList from '../components/VehicleList';
import type { Vehicle } from '../types/Vehicle';

const vehicles: Vehicle[] = [
  {
    id: 1,
    brand: 'Renault',
    model: 'Clio',
    year: 2020,
    licensePlate: 'AB-123-CD',
    fuelType: 'Essence',
    mileage: 45000,
    status: 'Disponible',
  },
  {
    id: 2,
    brand: 'Peugeot',
    model: '308',
    year: 2019,
    licensePlate: 'EF-456-GH',
    fuelType: 'Diesel',
    mileage: 72000,
    status: 'En révision',
  },
];

const defaultProps = {
  vehicles,
  searchQuery: '',
  onSearchChange: vi.fn(),
  onView: vi.fn(),
  onEdit: vi.fn(),
  onDelete: vi.fn(),
  onAdd: vi.fn(),
};

describe('VehicleList', () => {
  beforeEach(() => {
    defaultProps.onSearchChange.mockClear();
    defaultProps.onView.mockClear();
    defaultProps.onEdit.mockClear();
    defaultProps.onDelete.mockClear();
    defaultProps.onAdd.mockClear();
  });

  it('renders the page title', () => {
    render(<VehicleList {...defaultProps} />);
    expect(screen.getByText('Gestion des véhicules')).toBeInTheDocument();
  });

  it('renders all vehicle cards', () => {
    render(<VehicleList {...defaultProps} />);
    expect(screen.getByTestId('vehicle-card-1')).toBeInTheDocument();
    expect(screen.getByTestId('vehicle-card-2')).toBeInTheDocument();
  });

  it('shows result count', () => {
    render(<VehicleList {...defaultProps} />);
    expect(screen.getByText(/2 véhicules trouvés/)).toBeInTheDocument();
  });

  it('shows singular form for 1 vehicle', () => {
    render(<VehicleList {...defaultProps} vehicles={[vehicles[0]]} />);
    expect(screen.getByText(/1 véhicule trouvé/)).toBeInTheDocument();
  });

  it('shows empty state when no vehicles', () => {
    render(<VehicleList {...defaultProps} vehicles={[]} />);
    expect(screen.getByText('Aucun véhicule trouvé.')).toBeInTheDocument();
  });

  it('shows filter reset option when searching with no results', () => {
    render(<VehicleList {...defaultProps} vehicles={[]} searchQuery="xyz" />);
    expect(screen.getByText(/effacez le filtre/)).toBeInTheDocument();
  });

  it('calls onAdd when add button is clicked', () => {
    render(<VehicleList {...defaultProps} />);
    fireEvent.click(screen.getAllByText('+ Ajouter un véhicule')[0]);
    expect(defaultProps.onAdd).toHaveBeenCalled();
  });

  it('calls onView when a vehicle Détails button is clicked', () => {
    render(<VehicleList {...defaultProps} />);
    fireEvent.click(screen.getAllByText('Détails')[0]);
    expect(defaultProps.onView).toHaveBeenCalledWith(1);
  });

  it('calls onSearchChange when search is cleared', () => {
    render(<VehicleList {...defaultProps} vehicles={[]} searchQuery="xyz" />);
    fireEvent.click(screen.getByText('effacez le filtre'));
    expect(defaultProps.onSearchChange).toHaveBeenCalledWith('');
  });
});
