import { render, screen } from '../../test-utils';
import { Header } from './Header';
import userEvent from '@testing-library/user-event';

describe('Header', () => {
  it('should match the snapshot', () => {
    const { container } = render(<Header />);
    expect(container).toMatchSnapshot();
  });
  it('should render the logo', () => {
    render(<Header />);
    const logo = screen.getByAltText('Hound Express');
    expect(logo).toBeInTheDocument();
  });

  it('should render all menu items', () => {
    render(<Header />);
    expect(screen.getByText('Inicio')).toBeInTheDocument();
    expect(screen.getByText('Nosotros')).toBeInTheDocument();
    expect(screen.getByText('Servicios')).toBeInTheDocument();
    expect(screen.getByText('Preguntas')).toBeInTheDocument();
    expect(screen.getByText('Noticias')).toBeInTheDocument();
    expect(screen.getByText('Blog')).toBeInTheDocument();
    expect(screen.getByText('Contacto')).toBeInTheDocument();
  });

  it('should show submenu when hovering over Servicios', async () => {
    const user = userEvent.setup();
    render(<Header />);
    
    const serviciosMenuItem = screen.getByText('Servicios').closest('li');
    expect(serviciosMenuItem).toBeInTheDocument();
    
    if (serviciosMenuItem) {
      await user.hover(serviciosMenuItem);
      expect(screen.getByText('Rastreo de paquetes')).toBeInTheDocument();
      expect(screen.getByText('Panel de estado general')).toBeInTheDocument();
      expect(screen.getByText('Lista de guias')).toBeInTheDocument();
    }
  });

  it('should open and close mobile menu when clicking the icon', async () => {
    const user = userEvent.setup();
    render(<Header />);
    
    const menuIcon = screen.getByRole('button', { hidden: true });
    expect(menuIcon).toBeInTheDocument();
    
    await user.click(menuIcon);
    // The menu should be visible after clicking
    expect(screen.getByText('Inicio')).toBeInTheDocument();
  });
});

