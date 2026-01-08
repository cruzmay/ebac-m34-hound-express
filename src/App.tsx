import { ThemeProvider } from 'styled-components';
import { Header } from './components/Header/Header';
import { Banner } from './components/Banner/Banner';
import { TrackingForm } from './components/TrackingForm/TrackingForm';
import { GeneralInfo } from './components/GeneralInfo/GeneralInfo';
import { TrackingTable } from './components/TrackingTable/TrackingTable';
import { Modal } from './components/Modal/Modal';
import { Footer } from './components/Footer/Footer';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store/store';
import {
  addGuide,
  updateFormField,
  deleteGuide,
  openEditModal,
  closeModal,
  updateGuide,
} from './store/guidesSlice';
import { STATUS_LABELS } from './store/guidesSlice';
import { store } from './store/store';
import { theme } from './theme';
import { GlobalStyles } from './theme/GlobalStyles';
import { AppContainer, Main, MainContent } from './App.styles';

function App() {
  const dispatch = useDispatch<AppDispatch>();
  
  const guides = useSelector((state: RootState) => Object.values(state.guides.guides));
  const formData = useSelector((state: RootState) => state.guides.formData);
  const isModalOpen = useSelector((state: RootState) => state.guides.isModalOpen);
  const editingGuide = useSelector((state: RootState) => state.guides.editingGuide);
  const statusCount = useSelector((state: RootState) => state.guides.statusCount);
  
  const activeGuidesCount = guides.length;
  const transitGuidesCount = statusCount.en_transito;
  const deliveredGuidesCount = statusCount.entregado;

  const validateForm = (data: typeof formData): boolean => {
    const allFieldsFilled = Object.values(data).every(
      (value) => value.length > 0
    );
    
    const guideNumberRegex = /^\d+$/;
    const isGuideNumberValid = 
      guideNumberRegex.test(data.guideNumber) && 
      data.guideNumber.length >= 8;
    
    const dateIsValid = data.creationDate > new Date().toISOString().split('T')[0];
    
    return allFieldsFilled && isGuideNumberValid && dateIsValid;
  };

  const isFormValid = validateForm(formData);

  const handleAddGuide = () => {
    const currentState = store.getState();
    const existingGuide = currentState.guides.guides[formData.guideNumber];
    if (existingGuide) {
      alert('La guía ya existe');
      return;
    }
    dispatch(addGuide());
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AppContainer>
        <Header />
        <Banner />
        <Main>
          <TrackingForm
            formData={formData}
            onFieldChange={(field, value) => dispatch(updateFormField({ field, value }))}
            onSubmit={handleAddGuide}
            isValid={isFormValid}
          />
          <MainContent>
            <GeneralInfo
              activeGuides={activeGuidesCount}
              transitGuides={transitGuidesCount}
              deliveredGuides={deliveredGuidesCount}
            />
            <TrackingTable
              guides={guides}
              statusLabels={STATUS_LABELS}
              onEdit={(guide) => dispatch(openEditModal(guide))}
              onDelete={(guideNumber) => dispatch(deleteGuide(guideNumber))}
            />
          </MainContent>
        </Main>
        <Footer />
        <Modal
          isOpen={isModalOpen}
          guide={editingGuide}
          onClose={() => dispatch(closeModal())}
          onUpdate={(guide) => dispatch(updateGuide(guide))}
        />
      </AppContainer>
    </ThemeProvider>
  );
}

export default App;

