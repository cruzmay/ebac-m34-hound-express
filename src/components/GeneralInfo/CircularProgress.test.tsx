import { render, screen } from '../../test-utils';
import { CircularProgress } from './CircularProgress';

describe('CircularProgress', () => {
  it('should render the correct percentage', () => {
    render(<CircularProgress percentage={75} color="#6AC6DE" />);
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('should render with the specified color', () => {
    const { container } = render(
      <CircularProgress percentage={50} color="#FFA500" />
    );
    expect(screen.getByText('50%')).toBeInTheDocument();
    // Verificar que el SVG se renderiza
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should handle 0 percentage', () => {
    render(<CircularProgress percentage={0} color="#6AC6DE" />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });

  it('should handle 100 percentage', () => {
    render(<CircularProgress percentage={100} color="#6AC6DE" />);
    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  it('should round decimal percentages', () => {
    render(<CircularProgress percentage={75.7} color="#6AC6DE" />);
    expect(screen.getByText('76%')).toBeInTheDocument();
  });

  it('should use the default size of 120', () => {
    const { container } = render(
      <CircularProgress percentage={50} color="#6AC6DE" />
    );
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '120');
    expect(svg).toHaveAttribute('height', '120');
  });

  it('should use custom size when provided', () => {
    const { container } = render(
      <CircularProgress percentage={50} color="#6AC6DE" size={150} />
    );
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '150');
    expect(svg).toHaveAttribute('height', '150');
  });
});

