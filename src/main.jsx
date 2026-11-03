import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

import { PeriodDataProvider } from './providers/PeriodDataProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PeriodDataProvider>
        <App />
      </PeriodDataProvider>
  </StrictMode>,
)
