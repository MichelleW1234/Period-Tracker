import { useState, useEffect, useRef, useCallback } from "react";

import { EventInformer_Context } from "./EventInformerContext.jsx";

import { usePeriodData } from "../PeriodData/UsePeriodData.jsx";
import { useTime } from "../Time/UseTime.jsx";

import { eventNotificationKey } from "../../constants.js";
import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";


export function EventInformerProvider ({ children }) {

    const {Time} = useTime();
    const {PeriodData, setPeriodData} = usePeriodData();

    const [EventInformer, setEventInformer] = useState(() => {
        try {
            const bound_Sequence_EventInformerStored = JSON.parse(localStorage.getItem("EventInformer"));
            return bound_Sequence_EventInformerStored ? bound_Sequence_EventInformerStored : [];
        } catch {
            return [];
        }
    });


    const PeriodDataRef = useRef(PeriodData);

    useEffect(() => {
        PeriodDataRef.current = PeriodData;
    }, [PeriodData]);


    // Check for newly triggered reminders.
    const CheckReminders = useCallback(() => {
        
        const newAdditions = Object.entries(PeriodDataRef.current)
                                    .filter(([id, event]) =>
                                        event["remind"] !== -1 &&
                                        !event["reminderTriggered"] &&
                                        (event["startDate"] - event["remind"]) <= Time &&
                                        (event["startDate"] - event["remind"]) > Time - 1
                                    )
                                    .map(([id, event]) => ({

                                        "id": id,
                                        "title": event["title"],
                                        "start": event["startDate"],
                                        "reminder": event["remind"],
                                        "details": event["details"]
                                            
                                    }));

        if (newAdditions.length > 0){

            helpers_Player_UIIndicatorSounds(eventNotificationKey);

            setPeriodData(prev => {

                let copy = structuredClone(prev);

                newAdditions.forEach((item) => {
                    copy[item["id"]]["reminderTriggered"] = true;
                });

                return copy;

            });

            setEventInformer(prev => ([...prev, ...newAdditions]));

        }

    }, []);

    // Run the reminder check when the minute changes.
    useEffect(() => {
        CheckReminders();
    }, [Time, CheckReminders]);




    useEffect(() => {
        localStorage.setItem("EventInformer", JSON.stringify(EventInformer));
    }, [EventInformer]);

    return (
        <EventInformer_Context.Provider value={{ EventInformer, setEventInformer }}>
            {children}
        </EventInformer_Context.Provider>
    );

};