import React from 'react';
import { CircularProgressContainer, CircleSvg, CircleBackground, CircleProgress, PercentageText } from './CircularProgress.styles';

interface CircularProgressProps {
  percentage: number;
  color: string;
  size?: number;
}

export const CircularProgress = ({
  percentage,
  color,
  size = 120,
}: CircularProgressProps): React.ReactElement => {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <CircularProgressContainer>
      <CircleSvg width={size} height={size}>
        <CircleBackground
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth="8"
        />
        <CircleProgress
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth="8"
          stroke={color}
          strokeDasharray={circumference}
          $percentage={percentage}
        />
      </CircleSvg>
      <PercentageText $color={color}>
        {percentage.toFixed(0)}%
      </PercentageText>
    </CircularProgressContainer>
  );
};

