import {useState} from "react";
import { Link } from "react-router-dom";

import { usePeriodData } from "../providers/PeriodDataProvider.jsx";
import { useCurrentEvent } from "../providers/CurrentEventProvider.jsx";
import { useCurrentDate } from "../providers/CurrentDateProvider.jsx";

import "./OptionsFlag.css";

function OptionsFlag({currDate, setCurrDate}) {

  const {PeriodData, setPeriodData} = usePeriodData();
  const {CurrentEvent, setCurrentEvent} = useCurrentEvent();
  const {CurrentDate, setCurrentDate} = useCurrentDate();

  const includedPeriod = PeriodData.some(period => currDate >= period["startDate"] && currDate <= period["endDate"]);

  return (

    <div className="screenFloatingFlag">

        <div className="eventClipboard">

            <div className="buttonrow">

                <Link to = "/event" className="buttonActive" onClick = {() => setCurrentEvent({"start": currDate, "startTime": "00:00", "end": currDate, "endTime": "23:59", "title": "Untitled", "id": -1})}>+</Link>

                {!includedPeriod ? (

                    <button className = "buttonInactive">&#9776;</button>

                ) : (

                    <Link to = "/date" className="buttonActive" onClick = {() => setCurrentDate(currDate)}>&#9776;</Link>

                )}

                <button onClick = {() => setCurrDate(-1)}>Close</button>

            </div>

        </div>

    </div>

  );

}

export default OptionsFlag;