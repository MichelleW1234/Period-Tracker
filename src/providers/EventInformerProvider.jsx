import { useState, useEffect } from "react";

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

    useEffect(() => {
        localStorage.setItem("EventInformer", JSON.stringify(EventInformer));
    }, [EventInformer]);

    return (
        <EventInformer_Context.Provider value={{ EventInformer, setEventInformer }}>
            {children}
        </EventInformer_Context.Provider>
    );

};