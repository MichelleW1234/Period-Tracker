import { useState, useEffect, useRef, useCallback } from "react";

import { TimerInformer_Context } from "./TimerInformerContext.jsx";

import { useTime } from "../Time/UseTime.jsx";
import {useTimer} from "../Timer/UseTimer.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";
import { taskNotificationKey } from "../../constants.js";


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
                                        timer["timeProgress"] >= timer["timerAmount"] &&
                                        !timer["alarmTriggered"]
                                    )
                                    .map(([id, timer]) => ({

                                        "id": id,
                                        "timerAmount": timer["timerAmount"]
                                    }));

        if (newAdditions.length > 0){
        
            helpers_Player_UIIndicatorSounds(taskNotificationKey);

            setTimer(prev => {

                let copy = structuredClone(prev);

                newAdditions.forEach((item) => {
                    copy[item["id"]]["alarmTriggered"] = true;
                });

                return copy;

            });

            setTimerInformer(prev => ([...prev, ...newAdditions]));

        }

    }, []);

    // Run the reminder check when the minute changes.
    useEffect(() => {
        CheckReminders();
    }, [Time, CheckReminders]);


    useEffect(() => {
        localStorage.setItem("TimerInformer", JSON.stringify(TimerInformer));
    }, [TimerInformer]);

    return (
        <TimerInformer_Context.Provider value={{ TimerInformer, setTimerInformer }}>
            {children}
        </TimerInformer_Context.Provider>
    );

};