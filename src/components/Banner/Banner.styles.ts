import styled from 'styled-components';

export const BannerContainer = styled.section`
  background-image: url('/assets/banner.avif');
  background-size: cover;
  background-position: center 25%;
  padding: 4rem 2rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.white};
`;

export const BannerTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xxlarge};
  margin: 0 0 1rem 0;
`;

export const BannerDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.large};
  margin: 0 0 2rem 0;
`;

export const BannerButton = styled.a`
  display: inline-block;
  background-color: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.primary};
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  transition: all 0.3s;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

