import styled from 'styled-components';

export const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const Main = styled.main`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
  padding: 2rem;
  flex: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.large}) {
  display: flex;
  flex-direction: column;
   gap: 2rem;
  }
`;

export const MainContent = styled.section`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

