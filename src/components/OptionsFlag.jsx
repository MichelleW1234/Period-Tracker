import { Link } from "react-router-dom";

import { usePeriodData } from "../providers/PeriodDataProvider.jsx";
import { useCurrentEvent } from "../providers/CurrentEventProvider.jsx";
import { useCurrentDate } from "../providers/CurrentDateProvider.jsx";

import "./OptionsFlag.css";
import { useEventInformer } from "../providers/EventInformerProvider.jsx";

function OptionsFlag({holiday, setHoliday}) {

    const {PeriodData, setPeriodData} = usePeriodData();
    const {CurrentEvent, setCurrentEvent} = useCurrentEvent();
    const {CurrentDate, setCurrentDate} = useCurrentDate();
    const {EventInformer, setEventInformer} = useEventInformer();


    const thisDateEvents = Object.fromEntries(
        Object.entries(PeriodData).filter(([id, event]) =>
            CurrentDate <= new Date(new Date(event["endDate"]).getFullYear(), new Date(event["endDate"]).getMonth(), new Date(event["endDate"]).getDate()).getTime() &&
            CurrentDate >= new Date(new Date(event["startDate"]).getFullYear(), new Date(event["startDate"]).getMonth(), new Date(event["startDate"]).getDate()).getTime()
        )
    );

    const thisDateString = new Date(CurrentDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });



    const deleteEvent = (id) => {

        setPeriodData(prev => {

            let copy = { ...prev };
            delete copy[id];
            return copy;

        });

        setEventInformer(prev => 
            prev.filter(item => item["id"] !== id)
        );

    }

    const clearEvents = () => {

        const idsToDelete = Object.keys(thisDateEvents);

        setPeriodData(prev => {
            let copy = { ...prev };

            idsToDelete.forEach(id => {
                delete copy[id];
            });

            return copy;
        });

        setEventInformer(prev =>
            prev.filter(item => !idsToDelete.includes(item["id"]))
        );

    }

  return (

    <div className="screenFloatingFlag">

        <div className="eventClipboard">

            <h1>Your Events for {thisDateString} {holiday !== "" ? `(${holiday})` : null} : </h1>

            {Object.keys(thisDateEvents).length === 0 ? (
                
                null
            
            ) : (

                <div className="eventsList">

                    {Object.entries(thisDateEvents).map(([id, item], index) => {

                        return (

                            <div key = {index} className="event">

                                <div className="eventDescription">
                                    {item["title"].length >= 75 ? (
        
                                        <h2>{item["title"].slice(0, 75) + "..."}</h2>
                                    
                                    ) : (

                                        <h2>{item["title"]}</h2>

                                    )}

                                    <div className="progressContainer"> 

                                        <div className="progressDates">
                                            <div className = "progressStart">
                                                <h3>
                                                    {new Date(item["startDate"]).toLocaleString("en-US", {
                                                        month: "long",
                                                        day: "numeric",
                                                        year: "numeric"
                                                    })}
                                                </h3>
                                                <h3>
                                                    {new Date(item["startDate"]).toLocaleString("en-US", {
                                                        hour: "numeric",
                                                        minute: "2-digit"
                                                    })}
                                                </h3>
                                            </div>

                                            <div className = "progressEnd">
                                                <h3>
                                                    {new Date(item["endDate"]).toLocaleString("en-US", {
                                                        month: "long",
                                                        day: "numeric",
                                                        year: "numeric"
                                                    })}
                                                </h3>
                                                <h3>
                                                    {new Date(item["endDate"]).toLocaleString("en-US", {
                                                        hour: "numeric",
                                                        minute: "2-digit"
                                                    })}
                                                </h3>
                                            </div>

                                        </div>


                                        <div className = "ProgressBar_ComponentContainer-Template--Progressionbar">

                                            {Array.from({ length: 100 }, (_, i) => i + 1).map(num => {

                                                const now = Date.now();
                                                const notStarted = item["startDate"] > now;

                                                return(

                                                    notStarted ? (

                                                        <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--NotStarted"></div>

                                                    ) : (

                                                        num <= Math.min(100, Math.max(0, Math.floor(((now - item["startDate"]) / (item["endDate"] - item["startDate"])) * 100))) ? (

                                                            <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--Done"></div>

                                                        ) : (

                                                            <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--NotStarted"></div>

                                                        )

                                                    )

                                                )
                                        
                                            })}

                                        </div>

                                    </div>

                                    <h3>Additional Notes: {item["details"]}</h3>

                                </div>
                                
                                <div className="eventButtonRow">
                                
                                    <Link
                                        className= "buttonActive"
                                        to = "/event" 
                                        onClick = {() => setCurrentEvent({"start": CurrentDate, 
                                                                            "startTime": new Date(item["startDate"]).toLocaleTimeString("en-US", {
                                                                                hour: "2-digit",
                                                                                minute: "2-digit",
                                                                                hour12: false
                                                                                }), 
                                                                            "end": new Date(new Date(item["endDate"]).getFullYear(), new Date(item["endDate"]).getMonth(), new Date(item["endDate"]).getDate()).getTime(), 
                                                                            "endTime": new Date(item["endDate"]).toLocaleTimeString("en-US", {
                                                                                hour: "2-digit",
                                                                                minute: "2-digit",
                                                                                hour12: false
                                                                                }), 
                                                                            "title": item["title"],
                                                                            "id": id,
                                                                            "remind": item["remind"],
                                                                            "details": ""
                                                                })}
                                    >
                                        Edit
                                    </Link>  
                                    <button className="buttonActive" onClick = {() => deleteEvent(id)}>Delete</button>

                                </div>

                            </div>

                        )

                    })}

                </div>

            )}

            <div className="buttonrow">
                
                {Object.keys(thisDateEvents).length > 0 ? (

                    <button className="buttonActive" onClick = {() => clearEvents()}>Clear Events</button>

                ) : (

                    <button className="buttonInactive">Clear Events</button>

                )}

                <Link to = "/event" className="buttonActive" onClick = {() => setCurrentEvent({"start": CurrentDate, "startTime": "00:00", "end": CurrentDate, "endTime": "23:59", "title": "Untitled", "id": -1, "remind": -1, "details": ""})}>Add New Event</Link>
            </div>

        </div>

        <div className="buttonrow">

            <button className="buttonActive" onClick = {() => {
                setCurrentDate(-1);
                setHoliday("");
            }}>Close</button>

        </div>


    </div>

  );

}

export default OptionsFlag;