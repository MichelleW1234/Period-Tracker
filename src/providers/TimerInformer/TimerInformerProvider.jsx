import { useState, useEffect, useRef, useCallback } from "react";

import { TimerInformer_Context } from "./TimerInformerContext.jsx";

import { useTime } from "../Time/UseTime.jsx";
import {useTimer} from "../Timer/UseTimer.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";
import { timerNotificationKey } from "../../constants.js";


export function TimerInformerProvider ({ children }) {

    const {Time} = useTime();
    const {Timer, setTimer} = useTimer();

    const [TimerInformer, setTimerInformer] = useState(() => {
        try {
            const bound_Sequence_TimerInformerStored = JSON.parse(localStorage.getItem("TimerInformer"));
            return bound_Sequence_TimerInformerStored ? bound_Sequence_TimerInformerStored : [];
        } catch {
            return [];
        }
    });


    const TimerRef = useRef(Timer);
    
    useEffect(() => {
        TimerRef.current = Timer;
    }, [Timer]);


    const CheckReminders = useCallback(() => {
    
        const newAdditions =  Object.entries(TimerRef.current)
                                    .filter(([id, timer]) =>
                                        timer["timeProgress"] === timer["timerAmount"] &&
                                        !timer["alarmTriggered"]
                                    )
                                    .map(([id, timer]) => ({

                                        "oldId": id,
                                        "newId": crypto.randomUUID(),
                                        "timerAmount": timer["timerAmount"]
                                    }));

        if (newAdditions.length > 0){
        
            // TODO: 
            helpers_Player_UIIndicatorSounds(timerNotificationKey);

            setTimer(prev => {

                let copy = structuredClone(prev);

                newAdditions.forEach((item) => {
                    copy[item["oldId"]]["alarmTriggered"] = true;
                });

                return copy;

            });

            setTimerInformer(prev => ([...prev, ...newAdditions]));

        }

    }, [Time]);

    // Run the reminder check when the minute changes.
    useEffect(() => {
        CheckReminders();
    }, [CheckReminders]);


    useEffect(() => {
        localStorage.setItem("TimerInformer", JSON.stringify(TimerInformer));
    }, [TimerInformer]);

    return (
        <TimerInformer_Context.Provider value={{ TimerInformer, setTimerInformer }}>
            {children}
        </TimerInformer_Context.Provider>
    );

};