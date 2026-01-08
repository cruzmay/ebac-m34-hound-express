import { render, screen } from '../../test-utils';
import { TrackingTable } from './TrackingTable';
import userEvent from '@testing-library/user-event';
import { Guide } from '../../types';

describe('TrackingTable', () => {
  const mockGuides: Guide[] = [
    {
      guideNumber: '12345678',
      status: 'pendiente',
      origin: 'Bogotá',
      destination: 'Medellín',
      creationDate: '2024-01-15',
      recipient: 'Juan Pérez',
    },
    {
      guideNumber: '87654321',
      status: 'en_transito',
      origin: 'Cali',
      destination: 'Barranquilla',
      creationDate: '2024-01-20',
      recipient: 'María García',
    },
  ];

  const mockStatusLabels = {
    pendiente: 'Pendiente',
    en_transito: 'En tránsito',
    entregado: 'Entregado',
  };

  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the table with correct headers', () => {
    render(
      <TrackingTable
        guides={mockGuides}
        statusLabels={mockStatusLabels}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText('Lista de guías')).toBeInTheDocument();
    expect(screen.getByText('Número de guía')).toBeInTheDocument();
    expect(screen.getByText('Estado actual')).toBeInTheDocument();
    expect(screen.getByText('Origen')).toBeInTheDocument();
    expect(screen.getByText('Destino')).toBeInTheDocument();
    expect(screen.getByText('Fecha de Actualización')).toBeInTheDocument();
    expect(screen.getByText('Acciones')).toBeInTheDocument();
  });

  it('should show all guides in the table', () => {
    render(
      <TrackingTable
        guides={mockGuides}
        statusLabels={mockStatusLabels}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText('12345678')).toBeInTheDocument();
    expect(screen.getByText('87654321')).toBeInTheDocument();
    expect(screen.getByText('Bogotá')).toBeInTheDocument();
    expect(screen.getByText('Medellín')).toBeInTheDocument();
    expect(screen.getByText('Cali')).toBeInTheDocument();
    expect(screen.getByText('Barranquilla')).toBeInTheDocument();
  });

  it('should show the translated status of guides', () => {
    render(
      <TrackingTable
        guides={mockGuides}
        statusLabels={mockStatusLabels}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText('Pendiente')).toBeInTheDocument();
    expect(screen.getByText('En tránsito')).toBeInTheDocument();
  });

  it('should show message when there are no guides', () => {
    render(
      <TrackingTable
        guides={[]}
        statusLabels={mockStatusLabels}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText('No hay guías registradas')).toBeInTheDocument();
  });

  it('should call onEdit when clicking the Edit button', async () => {
    const user = userEvent.setup();
    render(
      <TrackingTable
        guides={mockGuides}
        statusLabels={mockStatusLabels}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    const editButtons = screen.getAllByText('Editar');
    await user.click(editButtons[0]);

    expect(mockOnEdit).toHaveBeenCalledTimes(1);
    expect(mockOnEdit).toHaveBeenCalledWith(mockGuides[0]);
  });

  it('should call onDelete when clicking the Delete button', async () => {
    const user = userEvent.setup();
    render(
      <TrackingTable
        guides={mockGuides}
        statusLabels={mockStatusLabels}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    const deleteButtons = screen.getAllByText('Eliminar');
    await user.click(deleteButtons[0]);

    expect(mockOnDelete).toHaveBeenCalledTimes(1);
    expect(mockOnDelete).toHaveBeenCalledWith('12345678');
  });

  it('should render dates correctly', () => {
    render(
      <TrackingTable
        guides={mockGuides}
        statusLabels={mockStatusLabels}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText('2024-01-15')).toBeInTheDocument();
    expect(screen.getByText('2024-01-20')).toBeInTheDocument();
  });
});

