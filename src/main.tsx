import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChakraProvider, defaultSystem } from '@chakra-ui/react';

import App from './App.tsx';
import './styles.css';
import { AcademicPlanContextProvider } from './context/academicPlanContext/AcademicPlanContext.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AcademicPlanContextProvider>
      <ChakraProvider value={defaultSystem}>
        <App />
      </ChakraProvider>
    </AcademicPlanContextProvider>
  </React.StrictMode>,
);