import { render, screen } from '../../test-utils';
import { Modal } from './Modal';
import userEvent from '@testing-library/user-event';
import { Guide } from '../../types';

describe('Modal', () => {
  const mockGuide: Guide = {
    guideNumber: '12345678',
    status: 'pendiente',
    origin: 'Bogotá',
    destination: 'Medellín',
    creationDate: '2024-01-15',
    recipient: 'Juan Pérez',
  };

  const mockOnClose = jest.fn();
  const mockOnUpdate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should not render when isOpen is false', () => {
    render(
      <Modal
        isOpen={false}
        guide={mockGuide}
        onClose={mockOnClose}
        onUpdate={mockOnUpdate}
      />
    );

    expect(screen.queryByText('Editar guía')).not.toBeInTheDocument();
  });

  it('should not render when guide is null', () => {
    render(
      <Modal
        isOpen={true}
        guide={null}
        onClose={mockOnClose}
        onUpdate={mockOnUpdate}
      />
    );

    expect(screen.queryByText('Editar guía')).not.toBeInTheDocument();
  });

  it('should render when isOpen is true and guide exists', () => {
    render(
      <Modal
        isOpen={true}
        guide={mockGuide}
        onClose={mockOnClose}
        onUpdate={mockOnUpdate}
      />
    );

    expect(screen.getByText('Editar guía')).toBeInTheDocument();
  });

  it('should show guide data in form fields', () => {
    render(
      <Modal
        isOpen={true}
        guide={mockGuide}
        onClose={mockOnClose}
        onUpdate={mockOnUpdate}
      />
    );

    const guideNumberInput = screen.getByDisplayValue('12345678');
    const originInput = screen.getByDisplayValue('Bogotá');
    const destinationInput = screen.getByDisplayValue('Medellín');
    const recipientInput = screen.getByDisplayValue('Juan Pérez');
    const dateInput = screen.getByDisplayValue('2024-01-15');

    expect(guideNumberInput).toBeInTheDocument();
    expect(originInput).toBeInTheDocument();
    expect(destinationInput).toBeInTheDocument();
    expect(recipientInput).toBeInTheDocument();
    expect(dateInput).toBeInTheDocument();
  });

  it('should have the guide number field disabled', () => {
    render(
      <Modal
        isOpen={true}
        guide={mockGuide}
        onClose={mockOnClose}
        onUpdate={mockOnUpdate}
      />
    );

    const guideNumberInput = screen.getByDisplayValue('12345678');
    expect(guideNumberInput).toBeDisabled();
  });

  it('should call onClose when clicking the close button', async () => {
    const user = userEvent.setup();
    render(
      <Modal
        isOpen={true}
        guide={mockGuide}
        onClose={mockOnClose}
        onUpdate={mockOnUpdate}
      />
    );

    const closeButton = screen.getByText('X');
    await user.click(closeButton);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('should call onClose when clicking the overlay', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Modal
        isOpen={true}
        guide={mockGuide}
        onClose={mockOnClose}
        onUpdate={mockOnUpdate}
      />
    );

    const overlay = container.querySelector('[class*="ModalOverlay"]');
    if (overlay) {
      await user.click(overlay);
      expect(mockOnClose).toHaveBeenCalledTimes(1);
    }
  });

  it('should update fields when user types', async () => {
    const user = userEvent.setup();
    render(
      <Modal
        isOpen={true}
        guide={mockGuide}
        onClose={mockOnClose}
        onUpdate={mockOnUpdate}
      />
    );

    const originInput = screen.getByDisplayValue('Bogotá');
    await user.clear(originInput);
    await user.type(originInput, 'Cali');

    expect(originInput).toHaveValue('Cali');
  });

  it('should call onUpdate when the form is submitted', async () => {
    const user = userEvent.setup();
    render(
      <Modal
        isOpen={true}
        guide={mockGuide}
        onClose={mockOnClose}
        onUpdate={mockOnUpdate}
      />
    );

    const submitButton = screen.getByRole('button', { name: /actualizar guía/i });
    await user.click(submitButton);

    expect(mockOnUpdate).toHaveBeenCalledTimes(1);
    expect(mockOnUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        guideNumber: '12345678',
        origin: 'Bogotá',
        destination: 'Medellín',
      })
    );
  });

  it('should show the correct status options', () => {
    render(
      <Modal
        isOpen={true}
        guide={mockGuide}
        onClose={mockOnClose}
        onUpdate={mockOnUpdate}
      />
    );

    expect(screen.getByRole('option', { name: 'Pendiente' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'En tránsito' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Entregado' })).toBeInTheDocument();
  });

  it('should update status when selecting a different option', async () => {
    const user = userEvent.setup();
    render(
      <Modal
        isOpen={true}
        guide={mockGuide}
        onClose={mockOnClose}
        onUpdate={mockOnUpdate}
      />
    );

    const statusSelect = screen.getByRole('combobox');
    await user.selectOptions(statusSelect, 'en_transito');

    expect(statusSelect).toHaveValue('en_transito');
  });
});

