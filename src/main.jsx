import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

import { PeriodDataProvider } from './providers/PeriodDataProvider.jsx';
import { CurrentDateProvider } from "./providers/CurrentDateProvider.jsx";
import { CurrentEventProvider } from "./providers/CurrentEventProvider.jsx";
import { EventInformerProvider } from './providers/EventInformerProvider.jsx';
import { TaskProvider } from './providers/TaskProvider.jsx';
import { TaskInformerProvider } from './providers/TaskInformerProvider.jsx';
import { TimeProvider } from './providers/TimeProvider.jsx';
import { TrashProvider } from './providers/TrashProvider.jsx';
import { TimerProvider } from './providers/TimerProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TimeProvider>
      <PeriodDataProvider><TaskProvider> <TimerProvider>
        <EventInformerProvider><TaskInformerProvider><TrashProvider><CurrentEventProvider><CurrentDateProvider>
          <App />
        </CurrentDateProvider></CurrentEventProvider></TrashProvider></TaskInformerProvider></EventInformerProvider>
      </TimerProvider></TaskProvider></PeriodDataProvider>
    </TimeProvider>
  </StrictMode>,
)
