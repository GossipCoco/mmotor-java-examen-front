import React from 'react';
import type { Vehicle } from '../types/Vehicle';
import VehicleCard from './VehicleCard';
import SearchBar from './SearchBar';

interface VehicleListProps {
  vehicles: Vehicle[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onView: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  onAdd: () => void;
}

const VehicleList: React.FC<VehicleListProps> = ({
  vehicles,
  searchQuery,
  onSearchChange,
  onView,
  onEdit,
  onDelete,
  onAdd,
}) => {
  return (
    <div className="vehicle-list-page">
      <div className="vehicle-list-header">
        <h2>Gestion des véhicules</h2>
        <button onClick={onAdd} className="btn btn-primary">
          + Ajouter un véhicule
        </button>
      </div>

      <SearchBar value={searchQuery} onChange={onSearchChange} />

      {vehicles.length === 0 ? (
        <div className="empty-state">
          <p>Aucun véhicule trouvé.</p>
          {searchQuery && (
            <p>
              Essayez une autre recherche ou{' '}
              <button className="link-btn" onClick={() => onSearchChange('')}>
                effacez le filtre
              </button>
              .
            </p>
          )}
        </div>
      ) : (
        <>
          <p className="result-count">{vehicles.length} véhicule{vehicles.length > 1 ? 's' : ''} trouvé{vehicles.length > 1 ? 's' : ''}</p>
          <div className="vehicle-grid">
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onView={onView}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default VehicleList;
