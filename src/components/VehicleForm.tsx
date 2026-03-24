import React, { useState } from 'react';
import { type Vehicle, type VehicleFormData, type FuelType } from '../types/Vehicle';

interface VehicleFormProps {
  initialData?: Vehicle;
  onSubmit: (data: VehicleFormData) => void;
  onCancel: () => void;
}

const FUEL_TYPES: FuelType[] = ['Essence', 'Diesel', 'Électrique', 'Hybride'];
const STATUSES: Vehicle['status'][] = ['Disponible', 'En révision', 'Loué'];

const emptyForm: VehicleFormData = {
  brand: '',
  model: '',
  year: new Date().getFullYear(),
  licensePlate: '',
  fuelType: 'Essence',
  mileage: 0,
  status: 'Disponible',
};

const VehicleForm: React.FC<VehicleFormProps> = ({ initialData, onSubmit, onCancel }) => {
  const [form, setForm] = useState<VehicleFormData>(
    initialData ? { ...initialData } : emptyForm
  );
  const [errors, setErrors] = useState<Partial<Record<keyof VehicleFormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof VehicleFormData, string>> = {};
    if (!form.brand.trim()) newErrors.brand = 'La marque est obligatoire';
    if (!form.model.trim()) newErrors.model = 'Le modèle est obligatoire';
    if (!form.licensePlate.trim()) newErrors.licensePlate = "L'immatriculation est obligatoire";
    if (form.year < 1900 || form.year > new Date().getFullYear() + 1)
      newErrors.year = 'Année invalide';
    if (form.mileage < 0) newErrors.mileage = 'Le kilométrage ne peut pas être négatif';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'year' || name === 'mileage' ? Number(value) : value,
    }));
    if (errors[name as keyof VehicleFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(form);
    }
  };

  return (
    <div className="vehicle-form-page">
      <div className="form-header">
        <h2>{initialData ? 'Modifier le véhicule' : 'Ajouter un véhicule'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="vehicle-form" noValidate>
        <div className="form-group">
          <label htmlFor="brand">Marque *</label>
          <input
            id="brand"
            name="brand"
            type="text"
            value={form.brand}
            onChange={handleChange}
            className={errors.brand ? 'input-error' : ''}
            placeholder="Ex: Renault"
          />
          {errors.brand && <span className="error-msg">{errors.brand}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="model">Modèle *</label>
          <input
            id="model"
            name="model"
            type="text"
            value={form.model}
            onChange={handleChange}
            className={errors.model ? 'input-error' : ''}
            placeholder="Ex: Clio"
          />
          {errors.model && <span className="error-msg">{errors.model}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="year">Année *</label>
          <input
            id="year"
            name="year"
            type="number"
            value={form.year}
            onChange={handleChange}
            min={1900}
            max={new Date().getFullYear() + 1}
            className={errors.year ? 'input-error' : ''}
          />
          {errors.year && <span className="error-msg">{errors.year}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="licensePlate">Immatriculation *</label>
          <input
            id="licensePlate"
            name="licensePlate"
            type="text"
            value={form.licensePlate}
            onChange={handleChange}
            className={errors.licensePlate ? 'input-error' : ''}
            placeholder="Ex: AB-123-CD"
          />
          {errors.licensePlate && <span className="error-msg">{errors.licensePlate}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="fuelType">Type de carburant</label>
          <select id="fuelType" name="fuelType" value={form.fuelType} onChange={handleChange}>
            {FUEL_TYPES.map((ft) => (
              <option key={ft} value={ft}>{ft}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="mileage">Kilométrage</label>
          <input
            id="mileage"
            name="mileage"
            type="number"
            value={form.mileage}
            onChange={handleChange}
            min={0}
            className={errors.mileage ? 'input-error' : ''}
          />
          {errors.mileage && <span className="error-msg">{errors.mileage}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="status">Statut</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            Annuler
          </button>
          <button type="submit" className="btn btn-primary">
            {initialData ? 'Enregistrer les modifications' : 'Ajouter le véhicule'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default VehicleForm;
