export type GuideStatus = 'pendiente' | 'en_transito' | 'entregado';

export interface Guide {
  guideNumber: string;
  status: GuideStatus;
  origin: string;
  destination: string;
  creationDate: string;
  recipient: string;
}

export interface GuideFormData {
  guideNumber: string;
  origin: string;
  destination: string;
  recipient: string;
  creationDate: string;
  status: GuideStatus;
}

export interface StatusCount {
  pendiente: number;
  en_transito: number;
  entregado: number;
}

export interface StatusLabels {
  pendiente: string;
  en_transito: string;
  entregado: string;
}

