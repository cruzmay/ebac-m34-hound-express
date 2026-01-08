import React from 'react';
import { BannerContainer, BannerTitle, BannerDescription, BannerButton } from './Banner.styles';

export const Banner: React.FC = () => {
  return (
    <BannerContainer>
      <BannerTitle>Bienvenido a Hound Express</BannerTitle>
      <BannerDescription>
        Somos una empresa de transporte que se dedica a llevar tus productos de
        forma segura y confiable.
      </BannerDescription>
      <BannerButton href="#">Ver más</BannerButton>
    </BannerContainer>
  );
};

