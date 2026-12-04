
import { useContext } from "react";
import { TimerInformer_Context } from "./TimerInformerContext.jsx";

export function useTimerInformer() {
    return useContext(TimerInformer_Context);
}