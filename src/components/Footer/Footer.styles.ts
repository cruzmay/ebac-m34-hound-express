import styled from 'styled-components';

export const FooterContainer = styled.footer`
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  padding: 2rem;
  text-align: center;
`;

export const Copyright = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.fontSizes.medium};
`;

