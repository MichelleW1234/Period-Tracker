import { createContext, useContext, useState, useEffect } from "react";
import { useTask } from "./TaskProvider.jsx";

export const TaskInformer_Context = createContext();

export function TaskInformerProvider ({ children }) {

    const {Task, setTask} = useTask();

    const [TaskInformer, setTaskInformer] = useState(() => {
        try {
        const bound_Sequence_TaskInformerStored = JSON.parse(localStorage.getItem("TaskInformer"));
        return bound_Sequence_TaskInformerStored ? bound_Sequence_TaskInformerStored : {"date": new Date(new Date().setHours(0, 0, 0, 0)).getTime(), "cleared": false};
        } catch {
        return {"date": new Date(new Date().setHours(0, 0, 0, 0)).getTime(), "cleared": false};
        }
    });


    useEffect(() => {

        const TaskInformer_Interval = setInterval(() => {

            const today = new Date(new Date().setHours(0, 0, 0, 0)).getTime();
            
            if (today !== TaskInformer["date"]) {

                setTaskInformer({"date": today, "cleared": false});

            }

        }, 60000);

        return () => clearInterval(TaskInformer_Interval);

    }, []);

    useEffect(() => {
        localStorage.setItem("TaskInformer", JSON.stringify(TaskInformer));
    }, [TaskInformer]);

    return (
        <TaskInformer_Context.Provider value={{ TaskInformer, setTaskInformer }}>
            {children}
        </TaskInformer_Context.Provider>
    );

};

export function useTaskInformer() {
  return useContext(TaskInformer_Context);
}
