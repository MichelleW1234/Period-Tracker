import { useState, useEffect, useRef } from "react";

import { EventInformer_Context } from "./EventInformerContext.jsx";

import { usePeriodData } from "./UsePeriodData.jsx";
import { useTime } from "./UseTime.jsx";


export function EventInformerProvider ({ children }) {

    const {Time} = useTime();
    const {PeriodData} = usePeriodData();

    const [EventInformer, setEventInformer] = useState(() => {
        try {
            const bound_Sequence_EventInformerStored = JSON.parse(localStorage.getItem("EventInformer"));
            return bound_Sequence_EventInformerStored ? bound_Sequence_EventInformerStored : [];
        } catch {
            return [];
        }
    });

    const currentTime = Math.floor(Time / 60000);
    const PeriodDataRef = useRef(PeriodData);
    const previousMinute = useRef(null);

    useEffect(() => {
        PeriodDataRef.current = PeriodData;
    }, [PeriodData]);

    useEffect(() => {

        if (previousMinute.current === currentTime) return;

        previousMinute.current = currentTime;

        const Reminder_Check = setTimeout(() => {

            const newAdditions = Object.entries(PeriodDataRef.current)
                .filter(([, event]) =>
                    event["remind"] !== -1 &&
                    event["startDate"] - event["remind"] <= currentTime &&
                    event["startDate"] - event["remind"] > currentTime - 1
                )
                .map(([id]) => id);

            if (newAdditions.length > 0) {
                setEventInformer(prev => {
                    const uniqueAdditions = newAdditions.filter(
                        id => !prev.includes(id)
                    );

                    return uniqueAdditions.length > 0
                        ? [...prev, ...uniqueAdditions]
                        : prev;
                });
            }

        }, 0);

        return () => clearTimeout(Reminder_Check);

    }, [currentTime]);

    /*
    useEffect(() => {

        const newAdditions = Object.entries(PeriodData)
                                .filter(([id, event]) =>
                                    event["remind"] !== -1 &&
                                    event["startDate"] - event["remind"] <= currentTime &&
                                    event["startDate"] - event["remind"] > currentTime - 1 &&
                                    !EventInformer.includes(id)
                                )
                                .map(([id]) => id);

        setEventInformer(prev => [...prev, ...newAdditions]);

    }, [PeriodData, currentTime, EventInformer]);
    */

    useEffect(() => {
        localStorage.setItem("EventInformer", JSON.stringify(EventInformer));
    }, [EventInformer]);

    return (
        <EventInformer_Context.Provider value={{ EventInformer, setEventInformer }}>
            {children}
        </EventInformer_Context.Provider>
    );

};