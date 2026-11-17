
import { useContext } from "react";
import { CurrentEvent_Context } from "./CurrentEventContext.jsx";

export function useCurrentEvent() {
    return useContext(CurrentEvent_Context);
}