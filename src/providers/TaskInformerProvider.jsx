import { useState, useEffect } from "react";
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



    if (dayNow !== TaskInformer["date"]) {

        setTaskInformer({"date": dayNow, "cleared": false});

    }



    useEffect(() => {
        localStorage.setItem("TaskInformer", JSON.stringify(TaskInformer));
    }, [TaskInformer]);

    return (
        <TaskInformer_Context.Provider value={{ TaskInformer, setTaskInformer }}>
            {children}
        </TaskInformer_Context.Provider>
    );

};