/*
  {event start date, event end date, event title}
*/

import { createContext, useContext, useState, useEffect } from "react";

const CurrentEvent_Context = createContext();

export function CurrentEventProvider({ children }) {

  const [CurrentEvent, setCurrentEvent] = useState(() => {
    try {
      const bound_Sequence_CurrentEventStored = JSON.parse(localStorage.getItem("CurrentEvent"));
      return bound_Sequence_CurrentEventStored ? bound_Sequence_CurrentEventStored : {};
    } catch {
      return {};
    }
  });


  useEffect(() => {
    localStorage.setItem("CurrentEvent", JSON.stringify(CurrentEvent));
  }, [CurrentEvent]);

  return (
    <CurrentEvent_Context.Provider value={{ CurrentEvent, setCurrentEvent }}>
      {children}
    </CurrentEvent_Context.Provider>
  );
  
}

export function useCurrentEvent() {
  return useContext(CurrentEvent_Context);
}

