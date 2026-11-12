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

            setEventInformer(prev => {

                let copy = [...prev];

                for (let i = 0; i<copy.length; i++){

                    if (PeriodData[copy[i]["id"]]["startDate"] <= Date.now() && PeriodData[copy[i]["id"]]["endDate"] >= Date.now()){

                        copy[i]["status"] = true;

                    } else {

                        copy[i]["status"] = false;

                    }

                }

                return copy;
            });

        }, 1000);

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
