
import { useContext } from "react";
import { Task_Context } from "./TaskContext.jsx";

export function useTask() {
    return useContext(Task_Context);
}