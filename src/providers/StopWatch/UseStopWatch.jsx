
import { useContext } from "react";
import { StopWatch_Context } from "./StopWatchContext.jsx";

export function useStopWatch() {
    return useContext(StopWatch_Context);
}