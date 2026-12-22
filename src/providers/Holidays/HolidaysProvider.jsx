import { useState, useEffect, useRef, useCallback } from "react";

import { Holidays_Context } from "./HolidaysContext.jsx";

import { usePeriodData } from "../PeriodData/UsePeriodData.jsx";
import { useTime } from "../Time/UseTime.jsx";
import { refreshHolidays } from "../../helpers/helpers.js";


export function HolidaysProvider ({ children }) {

    const {dayNow} = useTime();
    const {PeriodData, setPeriodData} = usePeriodData();

    const currentYear = new Date(dayNow).getFullYear();

    const [Holidays, setHolidays] = useState(() => {
        try {
            const bound_Sequence_HolidaysStored = JSON.parse(localStorage.getItem("Holidays"));
            return bound_Sequence_HolidaysStored ? bound_Sequence_HolidaysStored : refreshHolidays(currentYear);

        } catch {
            return refreshHolidays(currentYear);
        }
    });


    const PeriodDataRef = useRef(PeriodData);

    useEffect(() => {
        PeriodDataRef.current = PeriodData;
    }, [PeriodData]);


    // Check for newly triggered reminders.
    const CheckReminders = useCallback(() => {

        setHolidays(refreshHolidays(currentYear));

    }, [currentYear]);

    // Run the reminder check when the minute changes.
    useEffect(() => {
        CheckReminders();
    }, [CheckReminders]);



    useEffect(() => {
        localStorage.setItem("Holidays", JSON.stringify(Holidays));
    }, [Holidays]);

    return (
        <Holidays_Context.Provider value={{ Holidays, setHolidays }}>
            {children}
        </Holidays_Context.Provider>
    );

};