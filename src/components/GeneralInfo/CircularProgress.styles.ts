import styled from 'styled-components';

export const CircularProgressContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
`;

export const CircleSvg = styled.svg`
  transform: rotate(-90deg);
`;

export const CircleBackground = styled.circle`
  fill: none;
  stroke: ${({ theme }) => theme.colors.light};
  stroke-width: 8;
`;

export const CircleProgress = styled.circle<{ $percentage: number }>`
  fill: none;
  stroke-linecap: round;
  stroke-dashoffset: ${({ $percentage }) => {
    const radius = 55;
    const circumference = 2 * Math.PI * radius;
    return circumference - ($percentage / 100) * circumference;
  }};
  transition: stroke-dashoffset 1.5s ease-out;
`;

export const PercentageText = styled.span<{ $color: string }>`
  position: absolute;
  font-size: ${({ theme }) => theme.fontSizes.large};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ $color }) => $color};
`;

