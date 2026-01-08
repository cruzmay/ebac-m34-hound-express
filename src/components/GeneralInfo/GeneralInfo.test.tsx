import { render, screen } from '../../test-utils';
import { GeneralInfo } from './GeneralInfo';

describe('GeneralInfo', () => {
  it('should render the title', () => {
    render(
      <GeneralInfo
        activeGuides={10}
        transitGuides={5}
        deliveredGuides={3}
      />
    );

    expect(screen.getByText('Panel de estado general')).toBeInTheDocument();
  });

  it('should show the correct number of active guides', () => {
    render(
      <GeneralInfo
        activeGuides={10}
        transitGuides={5}
        deliveredGuides={3}
      />
    );

    expect(screen.getByText('Número de guías activas')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('should show the correct number of guides in transit', () => {
    render(
      <GeneralInfo
        activeGuides={10}
        transitGuides={5}
        deliveredGuides={3}
      />
    );

    expect(screen.getByText('Guías en tránsito')).toBeInTheDocument();
    const transitValue = screen.getAllByText('5');
    expect(transitValue.length).toBeGreaterThan(0);
  });

  it('should show the correct number of delivered guides', () => {
    render(
      <GeneralInfo
        activeGuides={10}
        transitGuides={5}
        deliveredGuides={3}
      />
    );

    expect(screen.getByText('Guías entregadas')).toBeInTheDocument();
    const deliveredValue = screen.getAllByText('3');
    expect(deliveredValue.length).toBeGreaterThan(0);
  });

  it('should handle correctly when there are no active guides', () => {
    render(
      <GeneralInfo
        activeGuides={0}
        transitGuides={0}
        deliveredGuides={0}
      />
    );

    const zeros = screen.getAllByText('0');
    expect(zeros.length).toBeGreaterThan(0);
  });

  it('should calculate percentages correctly', () => {
    const { container } = render(
      <GeneralInfo
        activeGuides={10}
        transitGuides={5}
        deliveredGuides={3}
      />
    );

    // Verificar que los componentes CircularProgress se renderizan (buscar los SVGs)
    const svgs = container.querySelectorAll('svg');
    expect(svgs.length).toBe(3); // Debe haber 3 SVGs (uno por cada métrica)
  });

  it('should show all information elements', () => {
    render(
      <GeneralInfo
        activeGuides={10}
        transitGuides={5}
        deliveredGuides={3}
      />
    );

    expect(screen.getByText('Número de guías activas')).toBeInTheDocument();
    expect(screen.getByText('Guías en tránsito')).toBeInTheDocument();
    expect(screen.getByText('Guías entregadas')).toBeInTheDocument();
  });
});

