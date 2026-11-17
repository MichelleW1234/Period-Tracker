/*
  {event start date, event end date, event title}
*/

import { useState, useEffect } from "react";

import { CurrentEvent_Context } from "./CurrentEventContext.jsx";

export function CurrentEventProvider({ children }) {

  const [CurrentEvent, setCurrentEvent] = useState(() => {
    try {
      const bound_Sequence_CurrentEventStored = JSON.parse(sessionStorage.getItem("CurrentEvent"));
      return bound_Sequence_CurrentEventStored ? bound_Sequence_CurrentEventStored : {};
    } catch {
      return {};
    }
  });


  useEffect(() => {
    sessionStorage.setItem("CurrentEvent", JSON.stringify(CurrentEvent));
  }, [CurrentEvent]);

  return (
    <CurrentEvent_Context.Provider value={{ CurrentEvent, setCurrentEvent }}>
      {children}
    </CurrentEvent_Context.Provider>
  );
  
}