import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Guide, GuideFormData, StatusCount, GuideStatus } from '../types';

const STATUS_LABELS: Record<GuideStatus, string> = {
  pendiente: 'Pendiente',
  en_transito: 'En tránsito',
  entregado: 'Entregado',
};

const initialFormData: GuideFormData = {
  guideNumber: '',
  origin: '',
  destination: '',
  recipient: '',
  creationDate: '',
  status: 'pendiente',
};

interface GuidesState {
  guides: Record<string, Guide>;
  formData: GuideFormData;
  statusCount: StatusCount;
  isModalOpen: boolean;
  editingGuide: Guide | null;
}

const initialState: GuidesState = {
  guides: {},
  formData: initialFormData,
  statusCount: {
    pendiente: 0,
    en_transito: 0,
    entregado: 0,
  },
  isModalOpen: false,
  editingGuide: null,
};

const guidesSlice = createSlice({
  name: 'guides',
  initialState,
  reducers: {
    updateFormField: (
      state: GuidesState,
      action: PayloadAction<{ field: keyof GuideFormData; value: string }>
    ) => {
      (state.formData[action.payload.field] as string) = action.payload.value;
    },
    addGuide: (state: GuidesState) => {
      const { formData, guides } = state;
      
      const allFieldsFilled = Object.values(formData).every(
        (value) => typeof value === 'string' && value.length > 0
      );
      
      const guideNumberRegex = /^\d+$/;
      const isGuideNumberValid = 
        guideNumberRegex.test(formData.guideNumber) && 
        formData.guideNumber.length >= 8;
      
      const dateIsValid = formData.creationDate > new Date().toISOString().split('T')[0];
      
      if (!allFieldsFilled || !isGuideNumberValid || !dateIsValid) {
        return;
      }

      if (guides[formData.guideNumber]) {
        return;
      }

      const newGuide: Guide = {
        guideNumber: formData.guideNumber,
        status: formData.status,
        origin: formData.origin,
        destination: formData.destination,
        creationDate: formData.creationDate,
        recipient: formData.recipient,
      };

      state.guides[formData.guideNumber] = newGuide;
      state.statusCount[formData.status] += 1;
      state.formData = initialFormData;
    },
    deleteGuide: (state: GuidesState, action: PayloadAction<string>) => {
      const guideNumber = action.payload;
      const guide = state.guides[guideNumber];
      
      if (!guide) return;

      state.statusCount[guide.status] -= 1;
      delete state.guides[guideNumber];
    },
    updateGuide: (state: GuidesState, action: PayloadAction<Guide>) => {
      const updatedGuide = action.payload;
      const oldGuide = state.guides[updatedGuide.guideNumber];
      
      if (!oldGuide) return;

      state.guides[updatedGuide.guideNumber] = updatedGuide;

      if (oldGuide.status !== updatedGuide.status) {
        state.statusCount[oldGuide.status] -= 1;
        state.statusCount[updatedGuide.status] += 1;
      }

      state.isModalOpen = false;
      state.editingGuide = null;
    },
    openEditModal: (state: GuidesState, action: PayloadAction<Guide>) => {
      state.editingGuide = action.payload;
      state.isModalOpen = true;
    },
    closeModal: (state: GuidesState) => {
      state.isModalOpen = false;
      state.editingGuide = null;
    },
    resetForm: (state: GuidesState) => {
      state.formData = initialFormData;
    },
  },
});

export const {
  updateFormField,
  addGuide,
  deleteGuide,
  updateGuide,
  openEditModal,
  closeModal,
  resetForm,
} = guidesSlice.actions;

export { STATUS_LABELS };
export default guidesSlice.reducer;

