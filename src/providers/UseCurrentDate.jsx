
import { useContext } from "react";
import { CurrentDate_Context } from "./CurrentDateContext.jsx";

export function useCurrentDate() {
    return useContext(CurrentDate_Context);
}