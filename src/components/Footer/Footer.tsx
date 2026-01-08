import React from 'react';
import { FooterContainer, Copyright } from './Footer.styles';

export const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <Copyright>
        Derechos reservados &copy; {new Date().getFullYear()} Hound Express
      </Copyright>
    </FooterContainer>
  );
};

