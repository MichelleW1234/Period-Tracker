import { useState, useEffect } from "react";
import { Time_Context } from "./TimeContext.jsx";


export function TimeProvider ({ children }) {

    const [Time, setTime] = useState(() => Date.now());
    const exactDateNow = new Date(Time);
    const dayNow = new Date(exactDateNow.getFullYear(), exactDateNow.getMonth(), exactDateNow.getDate()).getTime();

    useEffect(() => {

        const Time_Interval = setInterval(() => {
            setTime(Date.now());
        }, 1000);

        return () => clearInterval(Time_Interval);

    }, []);

    return (
        <Time_Context.Provider value={{ Time, exactDateNow, dayNow }}>
            {children}
        </Time_Context.Provider>
    );

};
