/*
    the month on the calnedar that the user last flipped to
*/


import { createContext, useContext, useState, useEffect } from "react";
import { monthKey, yearKey } from "../constants";

const Month_Context = createContext();

export function MonthProvider({ children }) {

  const [Month, setMonth] = useState(() => {
    try {
      const bound_Sequence_MonthStored = JSON.parse(sessionStorage.getItem("Month"));
      return bound_Sequence_MonthStored !== null ? bound_Sequence_MonthStored : {[monthKey] : new Date().getMonth(), [yearKey]: new Date().getFullYear()};
    } catch {
      return {[monthKey] : new Date().getMonth(), [yearKey]: new Date().getFullYear()};
    }
  });


  useEffect(() => {
    sessionStorage.setItem("Month", JSON.stringify(Month));
  }, [Month]);

  return (
    <Month_Context.Provider value={{ Month, setMonth }}>
      {children}
    </Month_Context.Provider>
  );
  
}

export function useMonth() {
  return useContext(Month_Context);
}

