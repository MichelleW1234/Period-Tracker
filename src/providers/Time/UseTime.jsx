
import { useContext } from "react";
import { Time_Context } from "./TimeContext.jsx";

export function useTime() {
    return useContext(Time_Context);
}