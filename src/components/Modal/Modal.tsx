import React, { useState, useEffect } from 'react';
import { Guide, GuideFormData, GuideStatus } from '../../types';
import {
  ModalOverlay,
  ModalContainer,
  ModalContent,
  CloseButton,
  Form,
  FormInput,
  FormSelect,
  FormButton,
  FormRow,
} from './Modal.styles';

interface ModalProps {
  isOpen: boolean;
  guide: Guide | null;
  onClose: () => void;
  onUpdate: (guide: Guide) => void;
}

export const Modal = ({
  isOpen,
  guide,
  onClose,
  onUpdate,
}: ModalProps): React.ReactElement   => {
  const [formData, setFormData] = useState<GuideFormData>({
    guideNumber: '',
    origin: '',
    destination: '',
    recipient: '',
    creationDate: '',
    status: 'pendiente',
  });

  useEffect(() => {
    if (guide) {
      setFormData({
        guideNumber: guide.guideNumber,
        origin: guide.origin,
        destination: guide.destination,
        recipient: guide.recipient,
        creationDate: guide.creationDate,
        status: guide.status,
      });
    }
  }, [guide]);

  if (!isOpen || !guide) {
    return <></>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedGuide: Guide = {
      guideNumber: formData.guideNumber,
      status: formData.status,
      origin: formData.origin,
      destination: formData.destination,
      creationDate: formData.creationDate,
      recipient: formData.recipient,
    };
    onUpdate(updatedGuide);
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>X</CloseButton>
        <ModalContent>
          <h2>Editar guía</h2>
          <Form onSubmit={handleSubmit}>
            <FormInput
              type="text"
              name="guideNumber"
              placeholder="Número de guía"
              value={formData.guideNumber}
              readOnly
              disabled
            />
            <FormRow>
              <FormInput
                type="text"
                placeholder="Origen"
                name="origin"
                value={formData.origin}
                onChange={(e) =>
                  setFormData({ ...formData, origin: e.target.value })
                }
              />
              <FormInput
                type="text"
                placeholder="Destino"
                name="destination"
                value={formData.destination}
                onChange={(e) =>
                  setFormData({ ...formData, destination: e.target.value })
                }
              />
            </FormRow>
            <FormInput
              type="text"
              placeholder="Destinatario"
              name="recipient"
              value={formData.recipient}
              onChange={(e) =>
                setFormData({ ...formData, recipient: e.target.value })
              }
            />
            <FormRow>
              <FormInput
                type="date"
                placeholder="Fecha de creación"
                name="creationDate"
                value={formData.creationDate}
                onChange={(e) =>
                  setFormData({ ...formData, creationDate: e.target.value })
                }
              />
              <FormSelect
                name="status"
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as GuideStatus,
                  })
                }
              >
                <option value="pendiente">Pendiente</option>
                <option value="en_transito">En tránsito</option>
                <option value="entregado">Entregado</option>
              </FormSelect>
            </FormRow>
            <FormButton type="submit">Actualizar guía</FormButton>
          </Form>
        </ModalContent>
      </ModalContainer>
    </ModalOverlay>
  );
};

