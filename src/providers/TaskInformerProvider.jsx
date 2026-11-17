import { createContext, useContext, useState, useEffect } from "react";
import { useTime } from "./TimeProvider.jsx";

export const TaskInformer_Context = createContext();

export function TaskInformerProvider ({ children }) {

    const {dayNow} = useTime();

    const [TaskInformer, setTaskInformer] = useState(() => {
        try {
            const bound_Sequence_TaskInformerStored = JSON.parse(localStorage.getItem("TaskInformer"));
            return bound_Sequence_TaskInformerStored ? bound_Sequence_TaskInformerStored : {"date": dayNow, "cleared": false};
        } catch {
        return {"date": dayNow, "cleared": false};
        }
    });


    useEffect(() => {

        const TaskInformer_Interval = setInterval(() => {
            
            if (dayNow !== TaskInformer["date"]) {

                setTaskInformer({"date": dayNow, "cleared": false});

            }

        }, 60000);

        return () => clearInterval(TaskInformer_Interval);

    }, [dayNow, TaskInformer]);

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
