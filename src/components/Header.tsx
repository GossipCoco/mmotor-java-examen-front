import React from 'react';

interface HeaderProps {
  onNavigate: (page: 'list' | 'add') => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  return (
    <header className="app-header">
      <div className="header-brand" onClick={() => onNavigate('list')} role="button" tabIndex={0}>
        <span className="header-logo">🚗</span>
        <h1>MMotor</h1>
      </div>
      <nav className="header-nav">
        <button onClick={() => onNavigate('list')} className="nav-btn">
          Liste des véhicules
        </button>
        <button onClick={() => onNavigate('add')} className="nav-btn nav-btn-primary">
          + Ajouter un véhicule
        </button>
      </nav>
    </header>
  );
};

export default Header;
