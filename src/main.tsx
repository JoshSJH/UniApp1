import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './styles.css';
import { AcademicPlanContextProvider } from './context/academicPlanContext/AcademicPlanContext.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AcademicPlanContextProvider>
      <App />
    </AcademicPlanContextProvider>
  </React.StrictMode>,
);