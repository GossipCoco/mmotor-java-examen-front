import React from 'react';
import type { Vehicle } from '../types/Vehicle';

interface VehicleDetailProps {
  vehicle: Vehicle;
  onEdit: (id: number) => void;
  onBack: () => void;
  onDelete: (id: number) => void;
}

const VehicleDetail: React.FC<VehicleDetailProps> = ({ vehicle, onEdit, onBack, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm(`Voulez-vous vraiment supprimer ${vehicle.brand} ${vehicle.model} ?`)) {
      onDelete(vehicle.id);
      onBack();
    }
  };

  return (
    <div className="vehicle-detail">
      <div className="detail-header">
        <button onClick={onBack} className="btn btn-secondary" aria-label="Retour">
          ← Retour
        </button>
        <h2>{vehicle.brand} {vehicle.model}</h2>
      </div>

      <div className="detail-card">
        <div className="detail-row">
          <span className="detail-label">Marque</span>
          <span className="detail-value">{vehicle.brand}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Modèle</span>
          <span className="detail-value">{vehicle.model}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Année</span>
          <span className="detail-value">{vehicle.year}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Immatriculation</span>
          <span className="detail-value">{vehicle.licensePlate}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Type de carburant</span>
          <span className="detail-value">{vehicle.fuelType}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Kilométrage</span>
          <span className="detail-value">{vehicle.mileage.toLocaleString('fr-FR')} km</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Statut</span>
          <span className="detail-value">{vehicle.status}</span>
        </div>
      </div>

      <div className="detail-actions">
        <button onClick={() => onEdit(vehicle.id)} className="btn btn-primary">
          Modifier
        </button>
        <button onClick={handleDelete} className="btn btn-danger">
          Supprimer
        </button>
      </div>
    </div>
  );
};

export default VehicleDetail;
