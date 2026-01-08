import React, { useState } from 'react';
import {
  HeaderContainer,
  Logo,
  Menu,
  MenuItem,
  Submenu,
  MenuIcon,
  MenuItemIcon,
} from './Header.styles';

export const Header = (): React.ReactElement => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);

  return (
    <HeaderContainer>
      <Logo>
        <img src="/assets/logo-hound-express.png" alt="Hound Express" />
      </Logo>
      <Menu $isOpen={isMenuOpen}>
        <MenuItem>
          <a href="#">Inicio</a>
        </MenuItem>
        <MenuItem>
          <a href="#">Nosotros</a>
        </MenuItem>
        <MenuItem
          onMouseEnter={() => setIsSubmenuOpen(true)}
          onMouseLeave={() => setIsSubmenuOpen(false)}
        >
          <a href="#">
            Servicios
            <MenuItemIcon $isOpen={isSubmenuOpen}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M297.4 438.6C309.9 451.1 330.2 451.1 342.7 438.6L502.7 278.6C515.2 266.1 515.2 245.8 502.7 233.3C490.2 220.8 469.9 220.8 457.4 233.3L320 370.7L182.6 233.4C170.1 220.9 149.8 220.9 137.3 233.4C124.8 245.9 124.8 266.2 137.3 278.7L297.3 438.7z" />
              </svg>
            </MenuItemIcon>
          </a>
          <Submenu $isOpen={isSubmenuOpen}>
            <MenuItem>
              <a href="#">Rastreo de paquetes</a>
            </MenuItem>
            <MenuItem>
              <a href="#">Panel de estado general</a>
            </MenuItem>
            <MenuItem>
              <a href="#">Lista de guias</a>
            </MenuItem>
          </Submenu>
        </MenuItem>
        <MenuItem>
          <a href="#">Preguntas</a>
        </MenuItem>
        <MenuItem>
          <a href="#">Noticias</a>
        </MenuItem>
        <MenuItem>
          <a href="#">Blog</a>
        </MenuItem>
        <MenuItem>
          <a href="#">Contacto</a>
        </MenuItem>
      </Menu>
      <MenuIcon onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
          <path d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z" />
        </svg>
      </MenuIcon>
    </HeaderContainer>
  );
};

