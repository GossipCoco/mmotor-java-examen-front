import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../components/SearchBar';

describe('SearchBar', () => {
  const mockOnChange = vi.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('renders the search input', () => {
    render(<SearchBar value="" onChange={mockOnChange} />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('displays the current value', () => {
    render(<SearchBar value="Renault" onChange={mockOnChange} />);
    expect(screen.getByDisplayValue('Renault')).toBeInTheDocument();
  });

  it('calls onChange when typing', () => {
    render(<SearchBar value="" onChange={mockOnChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'BMW' } });
    expect(mockOnChange).toHaveBeenCalledWith('BMW');
  });

  it('shows clear button when value is not empty', () => {
    render(<SearchBar value="test" onChange={mockOnChange} />);
    expect(screen.getByLabelText('Effacer la recherche')).toBeInTheDocument();
  });

  it('does not show clear button when value is empty', () => {
    render(<SearchBar value="" onChange={mockOnChange} />);
    expect(screen.queryByLabelText('Effacer la recherche')).not.toBeInTheDocument();
  });

  it('calls onChange with empty string when clear button is clicked', () => {
    render(<SearchBar value="test" onChange={mockOnChange} />);
    fireEvent.click(screen.getByLabelText('Effacer la recherche'));
    expect(mockOnChange).toHaveBeenCalledWith('');
  });

  it('has the correct placeholder', () => {
    render(<SearchBar value="" onChange={mockOnChange} />);
    expect(
      screen.getByPlaceholderText('Rechercher par marque, modèle ou immatriculation...')
    ).toBeInTheDocument();
  });
});
