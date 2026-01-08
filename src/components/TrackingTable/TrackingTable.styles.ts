import styled from 'styled-components';

export const TableContainer = styled.article`
  padding: 1.5rem;
  background-color: ${({ theme }) => theme.colors.white};
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border: 1px solid ${({ theme }) => theme.colors.gray};
  h2 {
    color: ${({ theme }) => theme.colors.primary};
    font-size: ${({ theme }) => theme.fontSizes.large};
    margin: 0 0 1.5rem 0;
  }
`;

export const TableWrapper = styled.div`
  overflow-x: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  border: 1px solid ${({ theme }) => theme.colors.gray};
`;

export const TableHead = styled.thead`
  background-color: ${({ theme }) => theme.colors.light};
`;

export const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: ${({ theme }) => theme.colors.light};
  }
`;

export const TableHeader = styled.th`
  padding: 1rem;
  text-align: left;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  border-bottom: 2px solid ${({ theme }) => theme.colors.gray};
`;

export const TableBody = styled.tbody``;

export const TableCell = styled.td`
  padding: 1rem;
  color: ${({ theme }) => theme.colors.primary};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray};
`;

export const ActionButton = styled.button<{ $variant?: 'delete' }>`
  background: none;
  border: none;
  color: ${({ theme, $variant }) =>
    $variant === 'delete' ? theme.colors.danger : theme.colors.secondary};
  cursor: pointer;
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  margin-right: 1rem;
  padding: 0.25rem 0.5rem;

  &:hover {
    text-decoration: underline;
  }
`;

