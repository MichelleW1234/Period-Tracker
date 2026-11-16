/*
  [{event start date, event end date, event title}]
*/

import { createContext, useContext, useState, useEffect } from "react";

const Task_Context = createContext();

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

export function useTask() {
  return useContext(Task_Context);
}

