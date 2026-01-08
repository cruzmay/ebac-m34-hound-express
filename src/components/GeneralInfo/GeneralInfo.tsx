import React, { useMemo } from 'react';
import {
  GeneralInfoContainer,
  Content,
  ContentItem,
  ItemTitle,
  ItemValue,
  CircleWrapper,
} from './GeneralInfo.styles';
import { CircularProgress } from './CircularProgress';

interface GeneralInfoProps {
  activeGuides: number;
  transitGuides: number;
  deliveredGuides: number;
}

export const GeneralInfo = ({
  activeGuides,
  transitGuides,
  deliveredGuides,
}: GeneralInfoProps): React.ReactElement => {
  const percentages = useMemo(() => {
    const total = activeGuides;
    if (total === 0) {
      return {
        active: 0,
        transit: 0,
        delivered: 0,
      };
    }
    return {
      active: 100,
      transit: (transitGuides / total) * 100,
      delivered: (deliveredGuides / total) * 100,
    };
  }, [activeGuides, transitGuides, deliveredGuides]);

  return (
    <GeneralInfoContainer>
      <h2>Panel de estado general</h2>
      <Content>
        <ContentItem>
          <CircleWrapper>
            <CircularProgress
              percentage={percentages.active}
              color="#6AC6DE"
            />
          </CircleWrapper>
          <ItemTitle>Número de guías activas</ItemTitle>
          <ItemValue $variant="info">{activeGuides}</ItemValue>
        </ContentItem>
        <ContentItem>
          <CircleWrapper>
            <CircularProgress
              percentage={percentages.transit}
              color="#FFA500"
            />
          </CircleWrapper>
          <ItemTitle>Guías en tránsito</ItemTitle>
          <ItemValue $variant="warning">{transitGuides}</ItemValue>
        </ContentItem>
        <ContentItem>
          <CircleWrapper>
            <CircularProgress
              percentage={percentages.delivered}
              color="#008000"
            />
          </CircleWrapper>
          <ItemTitle>Guías entregadas</ItemTitle>
          <ItemValue $variant="success">{deliveredGuides}</ItemValue>
        </ContentItem>
      </Content>
    </GeneralInfoContainer>
  );
};

