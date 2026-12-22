
import { useContext } from "react";
import { Holidays_Context } from "./HolidaysContext.jsx";

export function useHolidays() {
    return useContext(Holidays_Context);
}