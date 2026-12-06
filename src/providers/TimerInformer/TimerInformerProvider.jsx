import { useState, useEffect } from "react";

import { TimerInformer_Context } from "./TimerInformerContext.jsx";

import {useTimer} from "../Timer/UseTimer.jsx";


export function TimerInformerProvider ({ children }) {

    const {Timer, setTimer} = useTimer();

    const [TimerInformer, setTimerInformer] = useState(() => {
        try {
            const bound_Sequence_TimerInformerStored = JSON.parse(localStorage.getItem("TimerInformer"));
            return bound_Sequence_TimerInformerStored ? bound_Sequence_TimerInformerStored : [];
        } catch {
            return [];
        }
    });


    //TODO!!!!


    /**

    useEffect(() => {

        const newAdditions = Object.entries(Timer)
                        .filter(([, timer]) =>
                            timer["timerStatus"] === true &&
                            timer["timerProgress"] >= timer["timerAmount"]
                        )
                        .map(([id]) => id);

        setTimer(prev => {

            let copy = structuredClone(prev);

            Object.entries(copy).forEach(([id, timer]) => {

                if (newAdditions.includes(id)){

                    timer["alarmTriggered"] = true;

                }
                
            });

            return copy;

        });

        setTimerInformer(prev => [...prev, ...newAdditions.filter(id => !prev.includes(id))]);

    }, [Timer, setTimer]);
    **/



    useEffect(() => {
        localStorage.setItem("TimerInformer", JSON.stringify(TimerInformer));
    }, [TimerInformer]);

    return (
        <TimerInformer_Context.Provider value={{ TimerInformer, setTimerInformer }}>
            {children}
        </TimerInformer_Context.Provider>
    );

};