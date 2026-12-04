import { useState, useEffect } from "react";

import { TimerInformer_Context } from "./TimerInformerContext.jsx";


export function TimerInformerProvider ({ children }) {

    const [TimerInformer, setTimerInformer] = useState(() => {
        try {
            const bound_Sequence_TimerInformerStored = JSON.parse(localStorage.getItem("TimerInformer"));
            return bound_Sequence_TimerInformerStored ? bound_Sequence_TimerInformerStored : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("TimerInformer", JSON.stringify(TimerInformer));
    }, [TimerInformer]);

    return (
        <TimerInformer_Context.Provider value={{ TimerInformer, setTimerInformer }}>
            {children}
        </TimerInformer_Context.Provider>
    );

};