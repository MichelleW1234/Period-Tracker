/*
  [{event start date, event end date, event title}]
*/

import { useState, useEffect, useRef, useCallback } from "react";
import { StopWatch_Context } from "./StopWatchContext.jsx";

import { useTime } from "../Time/UseTime.jsx";

export function StopWatchProvider({ children }) {

  const { Time } = useTime();

  const [StopWatch, setStopWatch] = useState(() => {
    try {
      const bound_Sequence_StopWatchStored = JSON.parse(localStorage.getItem("StopWatch"));
      return bound_Sequence_StopWatchStored ? bound_Sequence_StopWatchStored : {
                                                                                  "totalTime": 0,
                                                                                  "laps": [],
                                                                                  "status": false,
                                                                                };
    } catch {
      return  {
        "totalTime": 0,
        "laps": [],
        "status": false,
      };
    }
  });
  
    const StopWatchRef = useRef(StopWatch);

    useEffect(() => {
      StopWatchRef.current = StopWatch;
    }, [StopWatch]);


    const CheckReminders = useCallback(() => {

      if (StopWatchRef.current["status"]){

        setStopWatch(prev => ({
          
          ...prev, 
          "totalTime": prev["totalTime"] + 1000,
          "status": prev["totalTime"] + 1000 === 86399000 ? false : prev["status"]
        
        }));

      }
  
    }, [Time]);

    // Run the reminder check when the minute changes.
    useEffect(() => {
        CheckReminders();
    }, [CheckReminders]);


  useEffect(() => {
    localStorage.setItem("StopWatch", JSON.stringify(StopWatch));
  }, [StopWatch]);

  return (
    <StopWatch_Context.Provider value={{ StopWatch, setStopWatch }}>
      {children}
    </StopWatch_Context.Provider>
  );
  
}