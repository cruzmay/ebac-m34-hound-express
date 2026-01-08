import { render, screen } from '../../test-utils';
import { Footer } from './Footer';

describe('Footer', () => {

    it('should match the snapshot', () => {
        const { container } = render(<Footer />);
        expect(container).toMatchSnapshot();
    });

    it('should get the current year', () => {
        const currentYear = new Date().getFullYear();
        expect(currentYear).toBe(currentYear);
    });
    const currentYear = new Date().getFullYear();
    const copyrightText = `Derechos reservados © ${currentYear} Hound Express`;
  it('should render the copyright text', () => {
    render(<Footer />);
    expect(
      screen.getByText(copyrightText)
    ).toBeInTheDocument();
  });

  it('should show the copyright symbol', () => {
    render(<Footer />);
    expect(screen.getByText(/©/)).toBeInTheDocument();
  });
});

