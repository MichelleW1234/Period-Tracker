import { Link } from "react-router-dom";

import { usePeriodData } from "../providers/PeriodDataProvider.jsx";
import { useCurrentEvent } from "../providers/CurrentEventProvider.jsx";
import { useCurrentDate } from "../providers/CurrentDateProvider.jsx";

import "./OptionsFlag.css";
import { useEventInformer } from "../providers/EventInformerProvider.jsx";

function OptionsFlag() {

  const {PeriodData, setPeriodData} = usePeriodData();
  const {CurrentEvent, setCurrentEvent} = useCurrentEvent();
  const {CurrentDate, setCurrentDate} = useCurrentDate();
  const {EventInformer, setEventInformer} = useEventInformer();


    const thisDateEvents = Object.fromEntries(
                        Object.entries(PeriodData).filter(event => CurrentDate >= event[1]["startDate"] && CurrentDate <= event[1]["endDate"])
                    );
    const thisDateString = new Date(CurrentDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });
    const todayDate = Date.now();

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

  return (

    <div className="screenFloatingFlag">

        <div className="eventClipboard">

            <h1>Your Events for {thisDateString}:</h1>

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

                                    <h3>
                                        Start: {new Date(item["startDate"]).toLocaleString("en-US", {
                                            month: "long",
                                            day: "numeric",
                                            year: "numeric",
                                            hour: "numeric",
                                            minute: "2-digit"
                                        })}
                                    </h3>
                                    <h3>
                                        End: {new Date(item["endDate"]).toLocaleString("en-US", {
                                            month: "long",
                                            day: "numeric",
                                            year: "numeric",
                                            hour: "numeric",
                                            minute: "2-digit"
                                        })}
                                    </h3>

                                    {item["endDate"] >= todayDate ? (

                                        <h3> Status: Active </h3>

                                    ) : (

                                        <h3> Status: Completed </h3>

                                    )}

                                </div>
                                
                                <div className="eventButtonRow">
                                
                                    <Link
                                        className= "buttonActive"
                                        to = "/event" 
                                        onClick = {() => setCurrentEvent({"start": new Date(new Date(item["startDate"]).getFullYear(), new Date(item["startDate"]).getMonth(), new Date(item["startDate"]).getDate()).getTime(), 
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
                                                                                    "id": id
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

            <Link to = "/event" className="buttonActive" onClick = {() => setCurrentEvent({"start": CurrentDate, "startTime": "00:00", "end": CurrentDate, "endTime": "23:59", "title": "Untitled", "id": -1})}>Add New Event</Link>

        </div>

        <div className="buttonrow">

            <button className="buttonActive" onClick = {() => setCurrentDate(-1)}>Close</button>

        </div>


    </div>

  );

}

export default OptionsFlag;