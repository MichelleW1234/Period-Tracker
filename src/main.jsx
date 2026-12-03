import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

import { PeriodDataProvider } from './providers/PeriodDataProvider.jsx';
import { EventInformerProvider } from './providers/EventInformerProvider.jsx';
import { TaskProvider } from './providers/TaskProvider.jsx';
import { TaskInformerProvider } from './providers/TaskInformerProvider.jsx';
import { TimeProvider } from './providers/TimeProvider.jsx';
import { TrashProvider } from './providers/TrashProvider.jsx';
import { TimerProvider } from './providers/TimerProvider.jsx';
import { StickyNotesProvider } from './providers/StickyNotesProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TimeProvider>
      <PeriodDataProvider><TaskProvider><StickyNotesProvider><TimerProvider>
        <EventInformerProvider><TaskInformerProvider><TrashProvider>
          <App />
        </TrashProvider></TaskInformerProvider></EventInformerProvider>
      </TimerProvider></StickyNotesProvider></TaskProvider></PeriodDataProvider>
    </TimeProvider>
  </StrictMode>
)
