import { createContext, useContext, useState, useEffect } from "react";
import { usePeriodData } from "./PeriodDataProvider";

export const EventInformer_Context = createContext();

export function EventInformerProvider ({ children }) {

    const {PeriodData, setPeriodData} = usePeriodData();

    const [EventInformer, setEventInformer] = useState(() => {
        try {
        const bound_Sequence_EventInformerStored = JSON.parse(localStorage.getItem("EventInformer"));
        return bound_Sequence_EventInformerStored ? bound_Sequence_EventInformerStored : [];
        } catch {
        return [];
        }
    });


    useEffect(() => {

        const EventInformer_Interval = setInterval(() => {

            const now = Date.now();

            setEventInformer(prev => {

                let copy = [...prev];

                const newAdditions = Object.fromEntries(
                                        Object.entries(PeriodData).filter(([id, event]) =>
                                            event["remind"] !== -1 &&
                                            event["startDate"] - event["remind"] <= now &&
                                            event["startDate"] - event["remind"] > now - 60000 &&
                                            !copy.includes(id)
                                        )
                                    );

                for (let id of Object.keys(newAdditions)) {
                    copy.push(id);
                }

                return copy;
            });

        }, 60000);

        return () => clearInterval(EventInformer_Interval);

    }, [PeriodData]);

    useEffect(() => {
        localStorage.setItem("EventInformer", JSON.stringify(EventInformer));
    }, [EventInformer]);

    return (
        <EventInformer_Context.Provider value={{ EventInformer, setEventInformer }}>
            {children}
        </EventInformer_Context.Provider>
    );

};

export function useEventInformer() {
  return useContext(EventInformer_Context);
}
