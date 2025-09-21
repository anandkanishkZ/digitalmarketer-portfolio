import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { logBundleInfo, reportWebVitals } from './utils/performance';

// Initialize performance monitoring
logBundleInfo();

// Report web vitals
reportWebVitals((metric) => {
  console.log('Web Vital:', metric);
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
