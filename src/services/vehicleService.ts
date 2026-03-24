import { type Vehicle, type VehicleFormData } from '../types/Vehicle';

const STORAGE_KEY = 'mmotor_vehicles';

const defaultVehicles: Vehicle[] = [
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
  {
    id: 3,
    brand: 'Tesla',
    model: 'Model 3',
    year: 2022,
    licensePlate: 'IJ-789-KL',
    fuelType: 'Électrique',
    mileage: 18000,
    status: 'Disponible',
  },
  {
    id: 4,
    brand: 'Toyota',
    model: 'Yaris',
    year: 2021,
    licensePlate: 'MN-012-OP',
    fuelType: 'Hybride',
    mileage: 30000,
    status: 'Loué',
  },
];

function loadVehicles(): Vehicle[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as Vehicle[];
    }
  } catch {
    // ignore parse errors
  }
  return defaultVehicles;
}

function saveVehicles(vehicles: Vehicle[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicles));
}

let nextId = loadVehicles().reduce((max, v) => Math.max(max, v.id), 0) + 1;

export const vehicleService = {
  getAll(): Vehicle[] {
    return loadVehicles();
  },

  getById(id: number): Vehicle | undefined {
    return loadVehicles().find((v) => v.id === id);
  },

  create(data: VehicleFormData): Vehicle {
    const vehicles = loadVehicles();
    const newVehicle: Vehicle = { id: nextId++, ...data };
    saveVehicles([...vehicles, newVehicle]);
    return newVehicle;
  },

  update(id: number, data: VehicleFormData): Vehicle | null {
    const vehicles = loadVehicles();
    const index = vehicles.findIndex((v) => v.id === id);
    if (index === -1) return null;
    const updated: Vehicle = { id, ...data };
    const newVehicles = [...vehicles];
    newVehicles[index] = updated;
    saveVehicles(newVehicles);
    return updated;
  },

  delete(id: number): boolean {
    const vehicles = loadVehicles();
    const filtered = vehicles.filter((v) => v.id !== id);
    if (filtered.length === vehicles.length) return false;
    saveVehicles(filtered);
    return true;
  },

  search(query: string): Vehicle[] {
    const q = query.toLowerCase();
    return loadVehicles().filter(
      (v) =>
        v.brand.toLowerCase().includes(q) ||
        v.model.toLowerCase().includes(q) ||
        v.licensePlate.toLowerCase().includes(q)
    );
  },
};
