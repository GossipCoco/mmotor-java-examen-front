import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useVehicles } from '../hooks/useVehicles';

beforeEach(() => {
  localStorage.clear();
});

describe('useVehicles', () => {
  it('initializes with default vehicles', () => {
    const { result } = renderHook(() => useVehicles());
    expect(result.current.vehicles.length).toBeGreaterThan(0);
  });

  it('addVehicle adds a new vehicle to the list', () => {
    const { result } = renderHook(() => useVehicles());
    const before = result.current.vehicles.length;
    act(() => {
      result.current.addVehicle({
        brand: 'BMW',
        model: 'X5',
        year: 2023,
        licensePlate: 'TT-000-TT',
        fuelType: 'Essence',
        mileage: 0,
        status: 'Disponible',
      });
    });
    expect(result.current.vehicles.length).toBe(before + 1);
  });

  it('updateVehicle updates an existing vehicle', () => {
    const { result } = renderHook(() => useVehicles());
    const target = result.current.vehicles[0];
    act(() => {
      result.current.updateVehicle(target.id, { ...target, brand: 'Modified' });
    });
    const updated = result.current.vehicles.find((v) => v.id === target.id);
    expect(updated?.brand).toBe('Modified');
  });

  it('updateVehicle returns null for non-existing vehicle', () => {
    const { result } = renderHook(() => useVehicles());
    let updated;
    act(() => {
      updated = result.current.updateVehicle(99999, {
        brand: 'X', model: 'Y', year: 2020, licensePlate: 'XX',
        fuelType: 'Essence', mileage: 0, status: 'Disponible',
      });
    });
    expect(updated).toBeNull();
  });

  it('deleteVehicle removes a vehicle from the list', () => {
    const { result } = renderHook(() => useVehicles());
    const before = result.current.vehicles.length;
    const targetId = result.current.vehicles[0].id;
    act(() => {
      result.current.deleteVehicle(targetId);
    });
    expect(result.current.vehicles.length).toBe(before - 1);
    expect(result.current.vehicles.find((v) => v.id === targetId)).toBeUndefined();
  });

  it('deleteVehicle returns false for non-existing vehicle', () => {
    const { result } = renderHook(() => useVehicles());
    let success;
    act(() => {
      success = result.current.deleteVehicle(99999);
    });
    expect(success).toBe(false);
  });

  it('getVehicle returns the correct vehicle', () => {
    const { result } = renderHook(() => useVehicles());
    const target = result.current.vehicles[0];
    const found = result.current.getVehicle(target.id);
    expect(found?.id).toBe(target.id);
  });

  it('setSearchQuery updates searchQuery', () => {
    const { result } = renderHook(() => useVehicles());
    act(() => {
      result.current.setSearchQuery('Renault');
    });
    expect(result.current.searchQuery).toBe('Renault');
  });

  it('filteredVehicles filters by search query', () => {
    const { result } = renderHook(() => useVehicles());
    act(() => {
      result.current.setSearchQuery('Renault');
    });
    expect(
      result.current.filteredVehicles.every((v) =>
        v.brand.toLowerCase().includes('renault') ||
        v.model.toLowerCase().includes('renault') ||
        v.licensePlate.toLowerCase().includes('renault')
      )
    ).toBe(true);
  });

  it('filteredVehicles returns all vehicles when query is empty', () => {
    const { result } = renderHook(() => useVehicles());
    expect(result.current.filteredVehicles.length).toBe(result.current.vehicles.length);
  });
});
