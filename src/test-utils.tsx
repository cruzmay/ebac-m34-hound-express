import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import guidesReducer from './store/guidesSlice';
import { ThemeProvider } from 'styled-components';
import { theme } from './theme';

const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      guides: guidesReducer,
    },
    preloadedState: {
      guides: {
        guides: {},
        formData: {
          guideNumber: '',
          origin: '',
          destination: '',
          recipient: '',
          creationDate: '',
          status: 'pendiente',
        },
        statusCount: {
          pendiente: 0,
          en_transito: 0,
          entregado: 0,
        },
        isModalOpen: false,
        editingGuide: null,
        ...initialState,
      },
    },
  });
};

interface AllTheProvidersProps {
  children: React.ReactNode;
  store?: ReturnType<typeof createTestStore>;
}

const AllTheProviders = ({ children, store }: AllTheProvidersProps) => {
  const testStore = store || createTestStore();
  
  return (
    <Provider store={testStore}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </Provider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'> & { store?: ReturnType<typeof createTestStore> }
) => {
  const { store, ...renderOptions } = options || {};
  
  return render(ui, {
    wrapper: (props) => <AllTheProviders {...props} store={store} />,
    ...renderOptions,
  });
};

export * from '@testing-library/react';
export { customRender as render, createTestStore };

