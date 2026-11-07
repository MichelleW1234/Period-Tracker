import {useState} from "react";
import { Link } from "react-router-dom";

import { usePeriodData } from "../providers/PeriodDataProvider.jsx";
import { useCurrentEvent } from "../providers/CurrentEventProvider.jsx";
import { useCurrentDate } from "../providers/CurrentDateProvider.jsx";

import "./ViewingFlag.css";

function ViewingFlag() {

  const {PeriodData, setPeriodData} = usePeriodData();
  const {CurrentEvent, setCurrentEvent} = useCurrentEvent();
  const {CurrentDate, setCurrentDate} = useCurrentDate();

  const thisDate = PeriodData.filter(event => CurrentDate >= event["startDate"] && CurrentDate <= event["endDate"]);
  const todayDate = Date.now();

  return (

    <div className="screenFloatingFlag">

      <div className="eventClipboard">

        <h1>Your Events</h1>

        <div className="eventsList">

          {thisDate.map((item, index) => {

            return (

              <div key = {index} className="eventBox">
                <label>
                  <input 
                    type="checkbox"
                    checked={item["endDate"] < todayDate}
                    readOnly
                  />
                  {item["title"]}
                </label>
                <Link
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
                                                                  "id": Object.keys(item)[0]
                                                    })}
                >
                  Edit
                </Link>
              </div>

            )

          })}

        </div>
        
      </div>
      
      <div className="buttonrow">
        <Link to = "/home" className="buttonActive" onClick = {() => setCurrentDate(-1)}>Close</Link>
      </div>

    </div>

  );

}

export default ViewingFlag;