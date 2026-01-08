import React, { useState } from 'react';
import { GuideFormData, GuideStatus } from '../../types';
import {
  TrackingContainer,
  Form,
  FormInput,
  FormSelect,
  FormButton,
  FormRow,
  InputWrapper,
  HelperText,
} from './TrackingForm.styles';

interface TrackingFormProps {
  formData: GuideFormData;
  onFieldChange: (field: keyof GuideFormData, value: string) => void;
  onSubmit: () => void;
  isValid: boolean;
}

export const TrackingForm = ({
  formData,
  onFieldChange,
  onSubmit,
  isValid,
}: TrackingFormProps): React.ReactElement => {
  const [guideNumberError, setGuideNumberError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const handleGuideNumberBlur = () => {
    const minDigits = 8;
    const currentLength = formData.guideNumber.length;
    
    if (currentLength > 0 && currentLength < minDigits) {
      const missing = minDigits - currentLength;
      setGuideNumberError(`Faltan ${missing} ${missing === 1 ? 'número' : 'números'}`);
    } else {
      setGuideNumberError('');
    }
  };

  const handleGuideNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    onFieldChange('guideNumber', value);
    if (guideNumberError) {
      setGuideNumberError('');
    }
  };


  return (
    <TrackingContainer>
      <h2>Registrar guía</h2>
      <Form onSubmit={handleSubmit}>
        <InputWrapper>
          <FormInput
            type="text"
            name="guideNumber"
            placeholder="Número de guía (mínimo 8 dígitos)"
            value={formData.guideNumber}
            onChange={handleGuideNumberChange}
            onBlur={handleGuideNumberBlur}
            maxLength={20}
            $hasError={!!guideNumberError}
          />
          {guideNumberError && <HelperText>{guideNumberError}</HelperText>}
        </InputWrapper>
        <FormRow>
          <FormInput
            type="text"
            placeholder="Origen"
            name="origin"
            value={formData.origin}
            onChange={(e) => onFieldChange('origin', e.target.value)}
          />
          <FormInput
            type="text"
            placeholder="Destino"
            name="destination"
            value={formData.destination}
            onChange={(e) => onFieldChange('destination', e.target.value)}
          />
        </FormRow>
        <FormInput
          type="text"
          placeholder="Destinatario"
          name="recipient"
          value={formData.recipient}
          onChange={(e) => onFieldChange('recipient', e.target.value)}
        />
        <FormRow>
          <FormInput
            type="date"
            placeholder="Fecha de creación"
            name="creationDate"
            value={formData.creationDate}
            onChange={(e) => onFieldChange('creationDate', e.target.value)}
          />
          <FormSelect
            name="status"
            value={formData.status}
            onChange={(e) => onFieldChange('status', e.target.value as GuideStatus)}
          >
            <option value="pendiente">Pendiente</option>
            <option value="en_transito">En tránsito</option>
            <option value="entregado">Entregado</option>
          </FormSelect>
        </FormRow>
        <FormButton type="submit" disabled={!isValid}>
          Registrar guía
        </FormButton>
      </Form>
    </TrackingContainer>
  );
};

