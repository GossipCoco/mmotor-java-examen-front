import { useState } from 'react';
import Header from './components/Header';
import VehicleList from './components/VehicleList';
import VehicleDetail from './components/VehicleDetail';
import VehicleForm from './components/VehicleForm';
import { useVehicles } from './hooks/useVehicles';
import { type VehicleFormData } from './types/Vehicle';
import './App.css';

type Page = 'list' | 'detail' | 'add' | 'edit';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('list');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const {
    filteredVehicles,
    searchQuery,
    setSearchQuery,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    getVehicle,
  } = useVehicles();

  const navigateTo = (page: Page, id?: number) => {
    setCurrentPage(page);
    if (id !== undefined) setSelectedId(id);
  };

  const handleView = (id: number) => navigateTo('detail', id);
  const handleEdit = (id: number) => navigateTo('edit', id);
  const handleAdd = () => navigateTo('add');

  const handleDelete = (id: number) => {
    deleteVehicle(id);
    navigateTo('list');
  };

  const handleFormSubmit = (data: VehicleFormData) => {
    if (currentPage === 'edit' && selectedId !== null) {
      updateVehicle(selectedId, data);
    } else {
      addVehicle(data);
    }
    navigateTo('list');
  };

  const handleFormCancel = () => navigateTo('list');

  const selectedVehicle =
    selectedId !== null ? getVehicle(selectedId) : undefined;

  return (
    <div className="app">
      <Header onNavigate={(p) => navigateTo(p)} />

      <main className="app-main">
        {currentPage === 'list' && (
          <VehicleList
            vehicles={filteredVehicles}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onAdd={handleAdd}
          />
        )}

        {currentPage === 'detail' && selectedVehicle && (
          <VehicleDetail
            vehicle={selectedVehicle}
            onEdit={handleEdit}
            onBack={() => navigateTo('list')}
            onDelete={handleDelete}
          />
        )}

        {(currentPage === 'add' || currentPage === 'edit') && (
          <VehicleForm
            key={currentPage === 'edit' ? `edit-${selectedId}` : 'add'}
            initialData={currentPage === 'edit' ? selectedVehicle : undefined}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        )}
      </main>
    </div>
  );
}

export default App;
