/*
  [{event start date, event end date, event title}]
*/

import { useState, useEffect } from "react";
import { PeriodData_Context } from "./PeriodDataContext.jsx";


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