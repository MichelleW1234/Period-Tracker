import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

import { PeriodDataProvider } from './providers/PeriodDataProvider.jsx';
import { CurrentDateProvider } from "./providers/CurrentDateProvider.jsx";
import { CurrentEventProvider } from "./providers/CurrentEventProvider.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PeriodDataProvider><CurrentEventProvider><CurrentDateProvider>
      <App />
    </CurrentDateProvider></CurrentEventProvider></PeriodDataProvider>
  </StrictMode>,
)
