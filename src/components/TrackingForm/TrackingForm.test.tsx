import { render, screen, fireEvent } from '../../test-utils';
import { TrackingForm } from './TrackingForm';
import userEvent from '@testing-library/user-event';
import { GuideFormData } from '../../types';

describe('TrackingForm', () => {
  it('should match the snapshot', () => {
    const { container } = render(
        <TrackingForm
        formData={mockFormData}
        onFieldChange={mockOnFieldChange}
        onSubmit={mockOnSubmit}
        isValid={false}
      />z
    );
    expect(container).toMatchSnapshot();
  });
  const mockFormData: GuideFormData = {
    guideNumber: '',
    origin: '',
    destination: '',
    recipient: '',
    creationDate: '',
    status: 'pendiente',
  };

  const mockOnFieldChange = jest.fn();
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render all form fields', () => {
    render(
      <TrackingForm
        formData={mockFormData}
        onFieldChange={mockOnFieldChange}
        onSubmit={mockOnSubmit}
        isValid={false}
      />
    );

    expect(screen.getByPlaceholderText(/número de guía/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Origen')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Destino')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Destinatario')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Fecha de creación')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /registrar guía/i })).toBeInTheDocument();
  });

  it('should call onFieldChange when a field changes', () => {
    render(
      <TrackingForm
        formData={mockFormData}
        onFieldChange={mockOnFieldChange}
        onSubmit={mockOnSubmit}
        isValid={false}
      />
    );

    const originInput = screen.getByPlaceholderText('Origen') as HTMLInputElement;
    fireEvent.change(originInput, { target: { value: 'Bogotá' } });

    expect(mockOnFieldChange).toHaveBeenCalledWith('origin', 'Bogotá');
  });

  it('should filter only numbers in the guide number field', () => {
    render(
      <TrackingForm
        formData={mockFormData}
        onFieldChange={mockOnFieldChange}
        onSubmit={mockOnSubmit}
        isValid={false}
      />
    );

    const guideNumberInput = screen.getByPlaceholderText(/número de guía/i) as HTMLInputElement;
    fireEvent.change(guideNumberInput, { target: { value: '123abc456' } });

    // Verificamos que se filtraron los caracteres no numéricos
    expect(mockOnFieldChange).toHaveBeenCalledWith('guideNumber', '123456');
  });

  it('should show error when guide number has less than 8 digits', async () => {
    const user = userEvent.setup();
    render(
      <TrackingForm
        formData={{ ...mockFormData, guideNumber: '12345' }}
        onFieldChange={mockOnFieldChange}
        onSubmit={mockOnSubmit}
        isValid={false}
      />
    );

    const guideNumberInput = screen.getByPlaceholderText(/número de guía/i);
    await user.click(guideNumberInput);
    await user.tab(); // Blur event

    expect(screen.getByText(/faltan \d+ número/i)).toBeInTheDocument();
  });

  it('should disable the button when isValid is false', () => {
    render(
      <TrackingForm
        formData={mockFormData}
        onFieldChange={mockOnFieldChange}
        onSubmit={mockOnSubmit}
        isValid={false}
      />
    );

    const submitButton = screen.getByRole('button', { name: /registrar guía/i });
    expect(submitButton).toBeDisabled();
  });

  it('should enable the button when isValid is true', () => {
    render(
      <TrackingForm
        formData={mockFormData}
        onFieldChange={mockOnFieldChange}
        onSubmit={mockOnSubmit}
        isValid={true}
      />
    );

    const submitButton = screen.getByRole('button', { name: /registrar guía/i });
    expect(submitButton).not.toBeDisabled();
  });

  it('should call onSubmit when the form is submitted', async () => {
    const user = userEvent.setup();
    render(
      <TrackingForm
        formData={mockFormData}
        onFieldChange={mockOnFieldChange}
        onSubmit={mockOnSubmit}
        isValid={true}
      />
    );

    const submitButton = screen.getByRole('button', { name: /registrar guía/i });
    await user.click(submitButton);

    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
  });

  it('should show the correct status options', () => {
    render(
      <TrackingForm
        formData={mockFormData}
        onFieldChange={mockOnFieldChange}
        onSubmit={mockOnSubmit}
        isValid={false}
      />
    );

    const statusSelect = screen.getByRole('combobox');
    expect(statusSelect).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Pendiente' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'En tránsito' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Entregado' })).toBeInTheDocument();
  });
});

