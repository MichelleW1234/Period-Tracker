/*
  Date number
*/

import { createContext, useContext, useState, useEffect } from "react";

const CurrentDate_Context = createContext();

export function CurrentDateProvider({ children }) {

  const [CurrentDate, setCurrentDate] = useState(() => {
    try {
      const bound_Sequence_CurrentDateStored = JSON.parse(sessionStorage.getItem("CurrentDate"));
      return bound_Sequence_CurrentDateStored ? bound_Sequence_CurrentDateStored : -1;
    } catch {
      return  -1;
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

export function useCurrentDate() {
  return useContext(CurrentDate_Context);
}

