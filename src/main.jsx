import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

import { MonthProvider } from './providers/MonthProvider.jsx';
import { PeriodDataProvider } from './providers/PeriodDataProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PeriodDataProvider><MonthProvider>
        <App />
      </MonthProvider></PeriodDataProvider>
  </StrictMode>,
)
