import React from 'react';
import type { Vehicle } from '../types/Vehicle';

interface VehicleCardProps {
  vehicle: Vehicle;
  onView: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

const statusColors: Record<Vehicle['status'], string> = {
  'Disponible': 'status-available',
  'En révision': 'status-review',
  'Loué': 'status-rented',
};

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onView, onEdit, onDelete }) => {
  return (
    <div className="vehicle-card" data-testid={`vehicle-card-${vehicle.id}`}>
      <div className="vehicle-card-header">
        <h3>{vehicle.brand} {vehicle.model}</h3>
        <span className={`status-badge ${statusColors[vehicle.status]}`}>
          {vehicle.status}
        </span>
      </div>
      <div className="vehicle-card-body">
        <p><strong>Année:</strong> {vehicle.year}</p>
        <p><strong>Immatriculation:</strong> {vehicle.licensePlate}</p>
        <p><strong>Carburant:</strong> {vehicle.fuelType}</p>
        <p><strong>Kilométrage:</strong> {vehicle.mileage.toLocaleString('fr-FR')} km</p>
      </div>
      <div className="vehicle-card-actions">
        <button onClick={() => onView(vehicle.id)} className="btn btn-secondary" aria-label={`Voir ${vehicle.brand} ${vehicle.model}`}>
          Détails
        </button>
        <button onClick={() => onEdit(vehicle.id)} className="btn btn-primary" aria-label={`Modifier ${vehicle.brand} ${vehicle.model}`}>
          Modifier
        </button>
        <button onClick={() => onDelete(vehicle.id)} className="btn btn-danger" aria-label={`Supprimer ${vehicle.brand} ${vehicle.model}`}>
          Supprimer
        </button>
      </div>
    </div>
  );
};

export default VehicleCard;
