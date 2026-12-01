
import { useContext } from "react";
import { Timer_Context } from "./TimerContext.jsx";

export function useTimer() {
    return useContext(Timer_Context);
}