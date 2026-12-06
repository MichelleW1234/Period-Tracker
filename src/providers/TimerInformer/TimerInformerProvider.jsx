import { useState, useEffect } from "react";

import { TimerInformer_Context } from "./TimerInformerContext.jsx";

import {useTimer} from "../Timer/UseTimer.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";
import { taskNotificationKey } from "../../constants.js";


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


    useEffect(() => {

        const newAdditions = Object.entries(Timer)
                        .filter(([id, timer]) =>
                            timer["timeProgress"] === timer["timerAmount"] &&
                            timer["alarmTriggered"] === false &&
                            !TimerInformer.includes(id)
                        )
                        .map(([id]) => id);

        if (newAdditions.length > 0){
        
            helpers_Player_UIIndicatorSounds(taskNotificationKey);

            setTimer(prev => {

                let copy = structuredClone(prev);

                Object.entries(copy).forEach(([id, timer]) => {

                    if (newAdditions.includes(id)){

                        copy[id]["alarmTriggered"] = true;

                    }

                });

                return copy;

            });

            setTimerInformer(prev => [...prev, ...newAdditions]);

        }

    }, [Timer]);


    useEffect(() => {
        localStorage.setItem("TimerInformer", JSON.stringify(TimerInformer));
    }, [TimerInformer]);

    return (
        <TimerInformer_Context.Provider value={{ TimerInformer, setTimerInformer }}>
            {children}
        </TimerInformer_Context.Provider>
    );

};