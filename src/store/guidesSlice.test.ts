import guidesReducer, {
  updateFormField,
  addGuide,
  deleteGuide,
  updateGuide,
  openEditModal,
  closeModal,
  resetForm,
  STATUS_LABELS,
} from './guidesSlice';
import { Guide, GuideFormData, GuideStatus } from '../types';

describe('guidesSlice', () => {
  const initialState = {
    guides: {},
    formData: {
      guideNumber: '',
      origin: '',
      destination: '',
      recipient: '',
      creationDate: '',
      status: 'pendiente' as GuideStatus,
    },
    statusCount: {
      pendiente: 0,
      en_transito: 0,
      entregado: 0,
    },
    isModalOpen: false,
    editingGuide: null,
  };

  describe('updateFormField', () => {
    it('should update a form field', () => {
      const action = updateFormField({ field: 'guideNumber', value: '12345678' });
      const state = guidesReducer(initialState, action);

      expect(state.formData.guideNumber).toBe('12345678');
    });

    it('should update the origin field', () => {
      const action = updateFormField({ field: 'origin', value: 'Bogotá' });
      const state = guidesReducer(initialState, action);

      expect(state.formData.origin).toBe('Bogotá');
    });

    it('should update the status', () => {
      const action = updateFormField({ field: 'status', value: 'en_transito' });
      const state = guidesReducer(initialState, action);

      expect(state.formData.status).toBe('en_transito');
    });
  });

  describe('addGuide', () => {
    it('should add a valid guide', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];

      const stateWithFormData = {
        ...initialState,
        formData: {
          guideNumber: '12345678',
          origin: 'Bogotá',
          destination: 'Medellín',
          recipient: 'Juan Pérez',
          creationDate: tomorrowStr,
          status: 'pendiente' as GuideStatus,
        },
      };

      const action = addGuide();
      const state = guidesReducer(stateWithFormData, action);

      expect(state.guides['12345678']).toBeDefined();
      expect(state.guides['12345678'].guideNumber).toBe('12345678');
      expect(state.guides['12345678'].origin).toBe('Bogotá');
      expect(state.statusCount.pendiente).toBe(1);
      expect(state.formData.guideNumber).toBe(''); // Debe resetear el formulario
    });

    it('should not add a guide if the number has less than 8 digits', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];

      const stateWithFormData = {
        ...initialState,
        formData: {
          guideNumber: '12345',
          origin: 'Bogotá',
          destination: 'Medellín',
          recipient: 'Juan Pérez',
          creationDate: tomorrowStr,
          status: 'pendiente' as GuideStatus,
        },
      };

      const action = addGuide();
      const state = guidesReducer(stateWithFormData, action);

      expect(Object.keys(state.guides)).toHaveLength(0);
    });

    it('should not add a guide if there are empty fields', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];

      const stateWithFormData = {
        ...initialState,
        formData: {
          guideNumber: '12345678',
          origin: '',
          destination: 'Medellín',
          recipient: 'Juan Pérez',
          creationDate: tomorrowStr,
          status: 'pendiente' as GuideStatus,
        },
      };

      const action = addGuide();
      const state = guidesReducer(stateWithFormData, action);

      expect(Object.keys(state.guides)).toHaveLength(0);
    });

    it('should not add a guide if the date is not in the future', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      const stateWithFormData = {
        ...initialState,
        formData: {
          guideNumber: '12345678',
          origin: 'Bogotá',
          destination: 'Medellín',
          recipient: 'Juan Pérez',
          creationDate: yesterdayStr,
          status: 'pendiente' as GuideStatus,
        },
      };

      const action = addGuide();
      const state = guidesReducer(stateWithFormData, action);

      expect(Object.keys(state.guides)).toHaveLength(0);
    });

    it('should not add a duplicate guide', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];

      const existingGuide: Guide = {
        guideNumber: '12345678',
        origin: 'Bogotá',
        destination: 'Medellín',
        recipient: 'Juan Pérez',
        creationDate: tomorrowStr,
        status: 'pendiente',
      };

      const stateWithExistingGuide = {
        ...initialState,
        guides: {
          '12345678': existingGuide,
        },
        formData: {
          guideNumber: '12345678',
          origin: 'Cali',
          destination: 'Barranquilla',
          recipient: 'María García',
          creationDate: tomorrowStr,
          status: 'en_transito' as GuideStatus,
        },
      };

      const action = addGuide();
      const state = guidesReducer(stateWithExistingGuide, action);

      expect(state.guides['12345678'].origin).toBe('Bogotá'); // No debe cambiar
    });

    it('should increment status counter correctly', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];

      const stateWithFormData = {
        ...initialState,
        formData: {
          guideNumber: '12345678',
          origin: 'Bogotá',
          destination: 'Medellín',
          recipient: 'Juan Pérez',
          creationDate: tomorrowStr,
          status: 'en_transito' as GuideStatus,
        },
      };

      const action = addGuide();
      const state = guidesReducer(stateWithFormData, action);

      expect(state.statusCount.en_transito).toBe(1);
      expect(state.statusCount.pendiente).toBe(0);
    });
  });

  describe('deleteGuide', () => {
    it('should delete an existing guide', () => {
      const guide: Guide = {
        guideNumber: '12345678',
        origin: 'Bogotá',
        destination: 'Medellín',
        recipient: 'Juan Pérez',
        creationDate: '2024-01-15',
        status: 'pendiente',
      };

      const stateWithGuide = {
        ...initialState,
        guides: {
          '12345678': guide,
        },
        statusCount: {
          pendiente: 1,
          en_transito: 0,
          entregado: 0,
        },
      };

      const action = deleteGuide('12345678');
      const state = guidesReducer(stateWithGuide, action);

      expect(state.guides['12345678']).toBeUndefined();
      expect(state.statusCount.pendiente).toBe(0);
    });

    it('should decrement status counter when deleting', () => {
      const guide: Guide = {
        guideNumber: '12345678',
        origin: 'Bogotá',
        destination: 'Medellín',
        recipient: 'Juan Pérez',
        creationDate: '2024-01-15',
        status: 'en_transito',
      };

      const stateWithGuide = {
        ...initialState,
        guides: {
          '12345678': guide,
        },
        statusCount: {
          pendiente: 0,
          en_transito: 1,
          entregado: 0,
        },
      };

      const action = deleteGuide('12345678');
      const state = guidesReducer(stateWithGuide, action);

      expect(state.statusCount.en_transito).toBe(0);
    });

    it('should do nothing if the guide does not exist', () => {
      const action = deleteGuide('99999999');
      const state = guidesReducer(initialState, action);

      expect(Object.keys(state.guides)).toHaveLength(0);
    });
  });

  describe('updateGuide', () => {
    it('should update an existing guide', () => {
      const existingGuide: Guide = {
        guideNumber: '12345678',
        origin: 'Bogotá',
        destination: 'Medellín',
        recipient: 'Juan Pérez',
        creationDate: '2024-01-15',
        status: 'pendiente',
      };

      const updatedGuide: Guide = {
        guideNumber: '12345678',
        origin: 'Cali',
        destination: 'Barranquilla',
        recipient: 'María García',
        creationDate: '2024-01-20',
        status: 'en_transito',
      };

      const stateWithGuide = {
        ...initialState,
        guides: {
          '12345678': existingGuide,
        },
        statusCount: {
          pendiente: 1,
          en_transito: 0,
          entregado: 0,
        },
        isModalOpen: true,
        editingGuide: existingGuide,
      };

      const action = updateGuide(updatedGuide);
      const state = guidesReducer(stateWithGuide, action);

      expect(state.guides['12345678']).toEqual(updatedGuide);
      expect(state.statusCount.pendiente).toBe(0);
      expect(state.statusCount.en_transito).toBe(1);
      expect(state.isModalOpen).toBe(false);
      expect(state.editingGuide).toBeNull();
    });

    it('should update counters when status changes', () => {
      const existingGuide: Guide = {
        guideNumber: '12345678',
        origin: 'Bogotá',
        destination: 'Medellín',
        recipient: 'Juan Pérez',
        creationDate: '2024-01-15',
        status: 'pendiente',
      };

      const updatedGuide: Guide = {
        ...existingGuide,
        status: 'entregado',
      };

      const stateWithGuide = {
        ...initialState,
        guides: {
          '12345678': existingGuide,
        },
        statusCount: {
          pendiente: 1,
          en_transito: 0,
          entregado: 0,
        },
      };

      const action = updateGuide(updatedGuide);
      const state = guidesReducer(stateWithGuide, action);

      expect(state.statusCount.pendiente).toBe(0);
      expect(state.statusCount.entregado).toBe(1);
    });

    it('should do nothing if the guide does not exist', () => {
      const guide: Guide = {
        guideNumber: '99999999',
        origin: 'Bogotá',
        destination: 'Medellín',
        recipient: 'Juan Pérez',
        creationDate: '2024-01-15',
        status: 'pendiente',
      };

      const action = updateGuide(guide);
      const state = guidesReducer(initialState, action);

      expect(Object.keys(state.guides)).toHaveLength(0);
    });
  });

  describe('openEditModal', () => {
    it('should open the modal and set the guide to edit', () => {
      const guide: Guide = {
        guideNumber: '12345678',
        origin: 'Bogotá',
        destination: 'Medellín',
        recipient: 'Juan Pérez',
        creationDate: '2024-01-15',
        status: 'pendiente',
      };

      const action = openEditModal(guide);
      const state = guidesReducer(initialState, action);

      expect(state.isModalOpen).toBe(true);
      expect(state.editingGuide).toEqual(guide);
    });
  });

  describe('closeModal', () => {
    it('should close the modal and clear the guide being edited', () => {
      const guide: Guide = {
        guideNumber: '12345678',
        origin: 'Bogotá',
        destination: 'Medellín',
        recipient: 'Juan Pérez',
        creationDate: '2024-01-15',
        status: 'pendiente',
      };

      const stateWithOpenModal = {
        ...initialState,
        isModalOpen: true,
        editingGuide: guide,
      };

      const action = closeModal();
      const state = guidesReducer(stateWithOpenModal, action);

      expect(state.isModalOpen).toBe(false);
      expect(state.editingGuide).toBeNull();
    });
  });

  describe('resetForm', () => {
    it('should reset the form to initial values', () => {
      const stateWithFormData = {
        ...initialState,
        formData: {
          guideNumber: '12345678',
          origin: 'Bogotá',
          destination: 'Medellín',
          recipient: 'Juan Pérez',
          creationDate: '2024-01-15',
          status: 'en_transito' as GuideStatus,
        },
      };

      const action = resetForm();
      const state = guidesReducer(stateWithFormData, action);

      expect(state.formData.guideNumber).toBe('');
      expect(state.formData.origin).toBe('');
      expect(state.formData.destination).toBe('');
      expect(state.formData.recipient).toBe('');
      expect(state.formData.creationDate).toBe('');
      expect(state.formData.status).toBe('pendiente');
    });
  });

  describe('STATUS_LABELS', () => {
    it('should have the correct labels for each status', () => {
      expect(STATUS_LABELS.pendiente).toBe('Pendiente');
      expect(STATUS_LABELS.en_transito).toBe('En tránsito');
      expect(STATUS_LABELS.entregado).toBe('Entregado');
    });
  });
});

