/*
  [{event start date, event end date, event title}]
*/

import { createContext, useContext, useState, useEffect } from "react";

const PeriodData_Context = createContext();

export function PeriodDataProvider({ children }) {

  const [PeriodData, setPeriodData] = useState(() => {
    try {
      const bound_Sequence_PeriodDataStored = JSON.parse(localStorage.getItem("PeriodData"));
      return bound_Sequence_PeriodDataStored ? bound_Sequence_PeriodDataStored : {};
    } catch {
      return  {};
    }
  });


  useEffect(() => {
    localStorage.setItem("PeriodData", JSON.stringify(PeriodData));
  }, [PeriodData]);

  return (
    <PeriodData_Context.Provider value={{ PeriodData, setPeriodData }}>
      {children}
    </PeriodData_Context.Provider>
  );
  
}

export function usePeriodData() {
  return useContext(PeriodData_Context);
}

