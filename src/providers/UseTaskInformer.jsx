
import { useContext } from "react";
import { TaskInformer_Context } from "./TaskInformerContext.jsx";

export function useTaskInformer() {
    return useContext(TaskInformer_Context);
}