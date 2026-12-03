/*
  [{event start date, event end date, event title}]
*/

import { useState, useEffect } from "react";
import { Task_Context } from "./TaskContext.jsx";


export function TaskProvider({ children }) {

  const [Task, setTask] = useState(() => {
    try {
      const bound_Sequence_TaskStored = JSON.parse(localStorage.getItem("Task"));
      return bound_Sequence_TaskStored ? bound_Sequence_TaskStored : {};
    } catch {
      return  {};
    }
  });


  useEffect(() => {
    localStorage.setItem("Task", JSON.stringify(Task));
  }, [Task]);

  return (
    <Task_Context.Provider value={{ Task, setTask }}>
      {children}
    </Task_Context.Provider>
  );
  
}