/*
  Date number
*/
import { useState, useEffect } from "react";
import { CurrentDate_Context } from "./CurrentDateContext.jsx";

export function CurrentDateProvider({ children }) {

  const [CurrentDate, setCurrentDate] = useState(() => {
    try {
      const bound_Sequence_CurrentDateStored = JSON.parse(sessionStorage.getItem("CurrentDate"));
      return bound_Sequence_CurrentDateStored ? bound_Sequence_CurrentDateStored : -1;
    } catch {
      return -1;
    }
  });

  useEffect(() => {
    sessionStorage.setItem("CurrentDate", JSON.stringify(CurrentDate));
  }, [CurrentDate]);

  return (
    <CurrentDate_Context.Provider value={{ CurrentDate, setCurrentDate }}>
      {children}
    </CurrentDate_Context.Provider>
  );
  
}

