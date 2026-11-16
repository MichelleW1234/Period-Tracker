import { createContext, useContext, useState, useEffect } from "react";
import { useTask } from "./TaskProvider.jsx";

export const TaskInformer_Context = createContext();

export function TaskInformerProvider ({ children }) {

    const {Task, setTask} = useTask();

    const [TaskInformer, setTaskInformer] = useState(() => {
        try {
        const bound_Sequence_TaskInformerStored = JSON.parse(localStorage.getItem("TaskInformer"));
        return bound_Sequence_TaskInformerStored ? bound_Sequence_TaskInformerStored : [];
        } catch {
        return [];
        }
    });


    useEffect(() => {

        const TaskInformer_Interval = setInterval(() => {

            const today = new Date();
            const todayDate = new Date(today.getFullYear(),today.getMonth(), today.getDate()).getTime();

            setTaskInformer(Object.entries(Task).filter(([id, task]) =>
                                        task["date"] === todayDate
                                    ).map(([id, task]) => id)
                            );

        }, 6000);

        return () => clearInterval(TaskInformer_Interval);

    }, [Task]);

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
