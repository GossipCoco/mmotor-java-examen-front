export type FuelType = 'Essence' | 'Diesel' | 'Électrique' | 'Hybride';

export interface Vehicle {
  id: number;
  brand: string;
  model: string;
  year: number;
  licensePlate: string;
  fuelType: FuelType;
  mileage: number;
  status: 'Disponible' | 'En révision' | 'Loué';
}

export type VehicleFormData = Omit<Vehicle, 'id'>;
