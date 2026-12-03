/*
  [{event start date, event end date, event title}]
*/

import { useState, useEffect } from "react";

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



  useEffect(() => {

    if (Object.keys(Timer).length !== 0) {
    
      if (Timer["timeProgress"] < Timer["timerAmount"] && Timer["timerStatus"]) {

        setTimer(prevTimer => ({

          ...prevTimer,
          "timeProgress": prevTimer["timeProgress"] + 1000,
          "timerStatus": prevTimer["timeProgress"] + 1000 >= prevTimer["timerAmount"] ? false : true

        }));

      }

    }
  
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