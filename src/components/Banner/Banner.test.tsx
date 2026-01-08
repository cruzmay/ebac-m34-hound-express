import { render, screen } from '../../test-utils';
import { Banner } from './Banner';

describe('Banner', () => {

  it('should match the snapshot', () => {
    const { container } = render(<Banner />);
    expect(container).toMatchSnapshot();
  });   
  it('should render the title', () => {
    render(<Banner />);
    expect(screen.getByText('Bienvenido a Hound Express')).toBeInTheDocument();
  });

  it('should render the description', () => {
    render(<Banner />);
    expect(
      screen.getByText(
        /Somos una empresa de transporte que se dedica a llevar tus productos de forma segura y confiable/i
      )
    ).toBeInTheDocument();
  });

  it('should render the "Ver más" button', () => {
    render(<Banner />);
    const button = screen.getByText('Ver más');
    expect(button).toBeInTheDocument();
    expect(button.closest('a')).toHaveAttribute('href', '#');
  });
});

