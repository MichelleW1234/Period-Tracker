import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

import { PeriodDataProvider } from './providers/PeriodData/PeriodDataProvider.jsx';
import { EventInformerProvider } from './providers/EventInformer/EventInformerProvider.jsx'
import { TaskProvider } from './providers/Task/TaskProvider.jsx';
import { TaskInformerProvider } from './providers/TaskInformer/TaskInformerProvider.jsx';
import { TimeProvider } from './providers/Time/TimeProvider.jsx';
import { TimerProvider } from './providers/Timer/TimerProvider.jsx';
import { StickyNotesProvider } from './providers/StickyNotes/StickyNotesProvider.jsx';
import { TimerInformerProvider } from './providers/TimerInformer/TimerInformerProvider.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TimeProvider>
      <PeriodDataProvider><TaskProvider><StickyNotesProvider><TimerProvider>
        <TimerInformerProvider><EventInformerProvider><TaskInformerProvider>
          <App />
        </TaskInformerProvider></EventInformerProvider></TimerInformerProvider>
      </TimerProvider></StickyNotesProvider></TaskProvider></PeriodDataProvider>
    </TimeProvider>
  </StrictMode>
)
