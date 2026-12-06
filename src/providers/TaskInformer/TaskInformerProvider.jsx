import { useState, useEffect, useRef} from "react";

import { useTime } from "../Time/UseTime.jsx";
import { useTask } from "../Task/UseTask.jsx";

import { TaskInformer_Context } from "./TaskInformerContext.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";
import { taskNotificationKey } from "../../constants.js";


export function TaskInformerProvider ({ children }) {

    const {dayNow} = useTime();
    const {Task, setTask} = useTask();

    const [TaskInformer, setTaskInformer] = useState(() => {
        try {
            const bound_Sequence_TaskInformerStored = JSON.parse(localStorage.getItem("TaskInformer"));
            return bound_Sequence_TaskInformerStored ? bound_Sequence_TaskInformerStored : [];
        } catch {
            return [];
        }
    });


    const TaskRef = useRef(Task);

    useEffect(() => {
        TaskRef.current = Task;
    }, [Task]);


    useEffect(() => {

        const newAdditions = Object.entries(TaskRef.current)
                        .filter(([id, task]) =>
                            task["remind"] === true &&
                            task["reminderTriggered"] === false &&
                            task["date"] === dayNow &&
                            !TaskInformer.includes(id)
                        )
                        .map(([id]) => id);


        if (newAdditions.length > 0){

            helpers_Player_UIIndicatorSounds(taskNotificationKey);

            setTask(prev => {

                let copy = structuredClone(prev);

                Object.entries(copy).forEach(([id, task]) => {

                    if (newAdditions.includes(id)){

                        copy[id]["reminderTriggered"] = true;

                    }
                    
                });

                return copy;

            });

            setTaskInformer(prev => [...prev, ...newAdditions]);

        }

    }, [dayNow]);


    useEffect(() => {
        localStorage.setItem("TaskInformer", JSON.stringify(TaskInformer));
    }, [TaskInformer]);

    return (
        <TaskInformer_Context.Provider value={{ TaskInformer, setTaskInformer }}>
            {children}
        </TaskInformer_Context.Provider>
    );

};