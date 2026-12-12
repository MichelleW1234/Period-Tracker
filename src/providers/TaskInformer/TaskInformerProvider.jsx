import { useState, useEffect, useRef, useCallback } from "react";

import { useTime } from "../Time/UseTime.jsx";
import { useTask } from "../Task/UseTask.jsx";

import { TaskInformer_Context } from "./TaskInformerContext.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";
import { taskNotificationKey } from "../../constants.js";


export function TaskInformerProvider ({ children }) {

    const {Task, setTask} = useTask();
    const {Time, dayNow} = useTime();

    const [TaskInformer, setTaskInformer] = useState(() => {
        try {
            const bound_Sequence_TaskInformerStored = JSON.parse(localStorage.getItem("TaskInformer"));
            return bound_Sequence_TaskInformerStored ? bound_Sequence_TaskInformerStored : [];
        } catch {
            return [];
        }
    });

    const TaskRef = useRef(Task);
    const dayNowRef = useRef(dayNow);


    useEffect(() => {
        dayNowRef.current = dayNow;
    }, [dayNow]);

    useEffect(() => {
        TaskRef.current = Task;
    }, [Task]);


    
    // Check for newly triggered reminders.
    const CheckReminders = useCallback(() => { 

        const newAdditions = Object.entries(TaskRef.current)
                                    .filter(([id, task]) =>
                                        task["remind"] &&
                                        !task["reminderTriggered"] &&
                                        task["date"] === dayNowRef.current
                                    )
                                    .map(([id, task]) => ({
                                        "oldId": id,
                                        "newId": crypto.randomUUID(),
                                        "title": task["title"],
                                        "date": task["date"]
                                    }));

        if (newAdditions.length > 0){

            helpers_Player_UIIndicatorSounds(taskNotificationKey);

            setTask(prev => {

                let copy = structuredClone(prev);

                newAdditions.forEach((item) => {
                    copy[item["oldId"]]["reminderTriggered"] = true;
                });

                return copy;

            });

            setTaskInformer(prev => ([...prev, ...newAdditions]));

        }

    }, [Time]);

    // Run the reminder check when the minute changes.
    useEffect(() => {
        CheckReminders();
    }, [CheckReminders]);


    useEffect(() => {
        localStorage.setItem("TaskInformer", JSON.stringify(TaskInformer));
    }, [TaskInformer]);

    return (
        <TaskInformer_Context.Provider value={{ TaskInformer, setTaskInformer }}>
            {children}
        </TaskInformer_Context.Provider>
    );

};