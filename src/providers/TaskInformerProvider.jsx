import { useState, useEffect, useMemo } from "react";
import { useTime } from "./UseTime.jsx";

import { TaskInformer_Context } from "./TaskInformerContext.jsx";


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

    const currentTaskInformer = useMemo(() => {

        return (
            TaskInformer["date"] !== dayNow
                ? { "date": dayNow, "cleared": false }
                : TaskInformer
        )
        
    }, [TaskInformer, dayNow]);

    useEffect(() => {
        localStorage.setItem("TaskInformer", JSON.stringify(currentTaskInformer));
    }, [currentTaskInformer]);

    return (
        <TaskInformer_Context.Provider value={{ TaskInformer: currentTaskInformer, setTaskInformer }}>
            {children}
        </TaskInformer_Context.Provider>
    );

};