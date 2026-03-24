import { describe, it, expect, beforeEach } from 'vitest';
import { vehicleService } from '../services/vehicleService';

// Clear localStorage before each test to ensure isolation
beforeEach(() => {
  localStorage.clear();
});

describe('vehicleService', () => {
  describe('getAll', () => {
    it('returns default vehicles when localStorage is empty', () => {
      const vehicles = vehicleService.getAll();
      expect(vehicles.length).toBeGreaterThan(0);
    });
  });

  describe('getById', () => {
    it('returns the vehicle with the matching id', () => {
      const all = vehicleService.getAll();
      const first = all[0];
      const found = vehicleService.getById(first.id);
      expect(found).toBeDefined();
      expect(found?.id).toBe(first.id);
    });

    it('returns undefined for a non-existing id', () => {
      const found = vehicleService.getById(99999);
      expect(found).toBeUndefined();
    });
  });

  describe('create', () => {
    it('creates a new vehicle and adds it to the list', () => {
      const before = vehicleService.getAll().length;
      const newVehicle = vehicleService.create({
        brand: 'BMW',
        model: 'X3',
        year: 2023,
        licensePlate: 'ZZ-999-ZZ',
        fuelType: 'Essence',
        mileage: 5000,
        status: 'Disponible',
      });
      const after = vehicleService.getAll().length;
      expect(after).toBe(before + 1);
      expect(newVehicle.brand).toBe('BMW');
      expect(newVehicle.id).toBeDefined();
    });

    it('assigns a unique id to each new vehicle', () => {
      const v1 = vehicleService.create({
        brand: 'A', model: 'B', year: 2020, licensePlate: 'X1',
        fuelType: 'Diesel', mileage: 0, status: 'Disponible',
      });
      const v2 = vehicleService.create({
        brand: 'C', model: 'D', year: 2021, licensePlate: 'X2',
        fuelType: 'Essence', mileage: 0, status: 'Loué',
      });
      expect(v1.id).not.toBe(v2.id);
    });
  });

  describe('update', () => {
    it('updates an existing vehicle', () => {
      const all = vehicleService.getAll();
      const target = all[0];
      const updated = vehicleService.update(target.id, {
        ...target,
        brand: 'Updated Brand',
      });
      expect(updated).not.toBeNull();
      expect(updated?.brand).toBe('Updated Brand');
      const found = vehicleService.getById(target.id);
      expect(found?.brand).toBe('Updated Brand');
    });

    it('returns null when trying to update a non-existing vehicle', () => {
      const result = vehicleService.update(99999, {
        brand: 'X', model: 'Y', year: 2020, licensePlate: 'XX',
        fuelType: 'Essence', mileage: 0, status: 'Disponible',
      });
      expect(result).toBeNull();
    });
  });

  describe('delete', () => {
    it('deletes an existing vehicle', () => {
      const before = vehicleService.getAll();
      const target = before[0];
      const result = vehicleService.delete(target.id);
      expect(result).toBe(true);
      const after = vehicleService.getAll();
      expect(after.length).toBe(before.length - 1);
      expect(after.find((v) => v.id === target.id)).toBeUndefined();
    });

    it('returns false when trying to delete a non-existing vehicle', () => {
      const result = vehicleService.delete(99999);
      expect(result).toBe(false);
    });
  });

  describe('search', () => {
    it('finds vehicles matching brand', () => {
      const results = vehicleService.search('Renault');
      expect(results.some((v) => v.brand.toLowerCase().includes('renault'))).toBe(true);
    });

    it('is case insensitive', () => {
      const lower = vehicleService.search('renault');
      const upper = vehicleService.search('RENAULT');
      expect(lower.length).toBe(upper.length);
    });

    it('returns empty array when no match', () => {
      const results = vehicleService.search('ZZZZZ_NO_MATCH');
      expect(results).toHaveLength(0);
    });

    it('finds vehicles by license plate', () => {
      const all = vehicleService.getAll();
      const plate = all[0].licensePlate;
      const results = vehicleService.search(plate);
      expect(results.length).toBeGreaterThan(0);
    });

    it('finds vehicles by model', () => {
      const results = vehicleService.search('Clio');
      expect(results.some((v) => v.model.toLowerCase().includes('clio'))).toBe(true);
    });
  });
});
