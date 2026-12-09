/*
  [{event start date, event end date, event title}]
*/

import { useState, useEffect, useRef } from "react";

import { Timer_Context } from "./TimerContext.jsx";
import { useTime } from "../Time/UseTime.jsx";


export function TimerProvider({ children }) {

  const {Time} = useTime();

  const [Timer, setTimer] = useState(() => {
    try {
      const bound_Sequence_TimerStored = JSON.parse(localStorage.getItem("Timer"));
      return bound_Sequence_TimerStored ? bound_Sequence_TimerStored : {};
    } catch {
      return  {};
    }
  });


  const TimerRef = useRef(Timer);

  useEffect(() => {
    TimerRef.current = Timer;
  }, [Timer]);

  useEffect(() => {

    Object.entries(TimerRef.current).forEach(([id, timer]) => {

      if (TimerRef.current[id]["timerStatus"] === true){
      
        if (TimerRef.current[id]["timeProgress"] < TimerRef.current[id]["timerAmount"] && TimerRef.current[id]["timerStatus"]) {

          setTimer(prevTimer => ({

            ...prevTimer,
            [id]: {
              ...prevTimer[id],
              "timeProgress": prevTimer[id]["timeProgress"] + 1000,
              "timerStatus": prevTimer[id]["timeProgress"] + 1000 === prevTimer[id]["timerAmount"] ? false : true,
            }

          }));

        }

      }

    });
  
  }, [Time]);



  useEffect(() => {
    localStorage.setItem("Timer", JSON.stringify(Timer));
  }, [Timer]);

  return (
    <Timer_Context.Provider value={{ Timer, setTimer }}>
      {children}
    </Timer_Context.Provider>
  );
  
}