import { useState, useCallback } from 'react';
import { type Vehicle, type VehicleFormData } from '../types/Vehicle';
import { vehicleService } from '../services/vehicleService';

export function useVehicles() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => vehicleService.getAll());
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVehicles = searchQuery
    ? vehicleService.search(searchQuery)
    : vehicles;

  const addVehicle = useCallback((data: VehicleFormData) => {
    const created = vehicleService.create(data);
    setVehicles(vehicleService.getAll());
    return created;
  }, []);

  const updateVehicle = useCallback((id: number, data: VehicleFormData) => {
    const updated = vehicleService.update(id, data);
    if (updated) setVehicles(vehicleService.getAll());
    return updated;
  }, []);

  const deleteVehicle = useCallback((id: number) => {
    const success = vehicleService.delete(id);
    if (success) setVehicles(vehicleService.getAll());
    return success;
  }, []);

  const getVehicle = useCallback((id: number) => {
    return vehicleService.getById(id);
  }, []);

  return {
    vehicles,
    filteredVehicles,
    searchQuery,
    setSearchQuery,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    getVehicle,
  };
}
