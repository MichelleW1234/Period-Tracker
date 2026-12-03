
import { useContext } from "react";
import { EventInformer_Context } from "./EventInformerContext.jsx";

export function useEventInformer() {
    return useContext(EventInformer_Context);
}