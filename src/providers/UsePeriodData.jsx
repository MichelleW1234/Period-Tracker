
import { useContext } from "react";
import { PeriodData_Context } from "./PeriodDataContext.jsx";

export function usePeriodData() {
    return useContext(PeriodData_Context);
}