import {useState} from "react";
import {Link } from "react-router-dom";

import { usePeriodData } from "../providers/PeriodDataProvider.jsx";
import { useCurrentEvent } from "../providers/CurrentEventProvider.jsx";

import "./EditingFlag.css";
import { useEventInformer } from "../providers/EventInformerProvider.jsx";

function EditingFlag() {

  const {PeriodData, setPeriodData} = usePeriodData();
  const {CurrentEvent, setCurrentEvent} = useCurrentEvent();
  const {EventInformer, setEventInformer} = useEventInformer();

  const [month, setMonth] = useState(new Date(CurrentEvent["start"]).getMonth());
  const [year, setYear] = useState(new Date(CurrentEvent["start"]).getFullYear());

  const daysInMonth = new Date(year, month + 1,0).getDate();
  const monthName = new Date(2000, month).toLocaleString("en-US", {
    month: "long"
  });

  const newStart = Object.keys(CurrentEvent).length > 0 ? new Date(CurrentEvent["start"]).setHours(...CurrentEvent["startTime"].split(":").map(Number)) : -1;
  const newEnd = Object.keys(CurrentEvent).length > 0 ? new Date(CurrentEvent["end"]).setHours(...CurrentEvent["endTime"].split(":").map(Number)) : -1;




  
  const addEventEndDate = (currDate) => {

    setCurrentEvent(prev => ({

      ...prev,

      "end": currDate

    }));

  }

  const confirm = () => {

    if (CurrentEvent["id"] === -1) {

      const newId = crypto.randomUUID(); 

      setPeriodData(prev => ({
        ...prev,
        [newId]: {
            "startDate": newStart,
            "endDate": newEnd,
            "title": CurrentEvent["title"] === "" ? "Untitled" : CurrentEvent["title"],
            "remind": CurrentEvent["remind"],
            "details" : CurrentEvent["details"]
        }
      }));

    } else {

      setPeriodData(prev => ({
          ...prev,
          [CurrentEvent["id"]]: {
            "startDate": newStart,
            "endDate": newEnd,
            "title": CurrentEvent["title"] === "" ? "Untitled" : CurrentEvent["title"],
            "remind": CurrentEvent["remind"],
            "details" : CurrentEvent["details"]
          }
      }));

      if (newStart - CurrentEvent["remind"] > Date.now()){

        setEventInformer(prev => {

          const copy = [...prev];
          const newArray = copy.filter(item => item !== CurrentEvent["id"]);
          return newArray;

        });

      }

    }

    setCurrentEvent({});

  }

   const backMonth = () => {

    if (month === 0) {

      setMonth(11);
      setYear(prev => prev - 1);

    } else {

      setMonth(prev => prev -1);

    }

  }

  const forwardMonth = () => {

    if (month === 11) {

      setMonth(0);
      setYear(prev => prev + 1);

    } else {

      setMonth(prev => prev + 1);

    }

  }


  
  return (

    <div className="screen">

      <div className="eventTimingStuff">

          <div className="eventCheckList">

            <div className="eventCalendar">

              <h1>{monthName} {year}</h1>

              <div className="miniCalendarDates">
                <h2 className="calendarDate">Sun</h2>
                <h2 className="calendarDate">Mon</h2>
                <h2 className="calendarDate">Tue</h2>
                <h2 className="calendarDate">Wed</h2>
                <h2 className="calendarDate">Thur</h2>
                <h2 className="calendarDate">Fri</h2>
                <h2 className="calendarDate">Sat</h2>
              </div>

              <div className = "miniCalendar">

                {Array.from({ length: new Date(year, month, 1).getDay()}).map((_, num) => {

                  const isSunday = (new Date(year, month, 1).getDay()) === 0;

                  return(

                    !isSunday  ? (

                      <div
                        key={num} 
                        className="calendarCellBlank">
                      </div>

                    ) : (

                      null

                    )

                  )
                
                })}

                {Array.from({ length: daysInMonth }, (_, num) => num + 1).map((num) => {

                  const currDate = new Date(year, month, num).getTime();

                  return (

                    currDate >= CurrentEvent["start"] ? (

                      <div 
                        key={num} 
                        className= {currDate === CurrentEvent["start"] ?  "miniCalendarBoxInteractiveMarked"
                          : currDate > CurrentEvent["start"] && (CurrentEvent["end"] !== -1 && currDate <= CurrentEvent["end"]) ? "miniCalendarBoxInteractiveMarked" 
                          : "miniCalendarBoxInteractiveUnmarked"}
                        onClick={() => addEventEndDate(currDate)}
                      >
                        <p>{num}</p>
                      </div>

                    ) : (

                      <div 
                        key={num} 
                        className= "miniCalendarBoxNoninteractive"
                      >
                        <p>{num}</p>
                      </div>

                    )

                  )

                })}

              </div>

              <div className="buttonrow">
                <button className="buttonActive" onClick = {() => backMonth()}>Last</button>
                <button className="buttonActive" onClick = {() => forwardMonth()}>Next</button>
              </div>

            </div>

            <div className="eventCalendar">

              <h1>
                Starts: {new Date(CurrentEvent["start"]).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric"
                })}  at: <input 
                            className="input"
                            type="time"
                            value={CurrentEvent["startTime"] ?? ""}
                            onChange={(e) => {
                              setCurrentEvent((prev) => ({
                                ...prev,
                                "startTime": e.target.value
                              }));
                            }}
                        />
              </h1>

              <h1>
                Ends: {new Date(CurrentEvent["end"]).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                      })} at: <input 
                          className="input"
                          type="time"
                          value={CurrentEvent["endTime"] ?? ""}
                          onChange={(e) => {
                            setCurrentEvent((prev) => ({
                              ...prev,
                              "endTime": e.target.value
                            }));
                          }}
                      />
              </h1>

              <h1> Set a Reminder: <select 
                  className="input"
                  value = {CurrentEvent["remind"]} 
                  onChange = {(e) => setCurrentEvent((prev) => ({
                                      ...prev,
                                      "remind": Number(e.target.value)
                                    }))}
                >
                  <option value = {-1} disabled = {Date.now() > newStart}> No reminder </option>
                  <option value = {0} disabled = {Date.now() > newStart}> At time of event </option>
                  <option value = {1800000} disabled = {Date.now() > newStart - 1800000}> 30 minutes before </option>
                  <option value = {3600000} disabled = {Date.now() > newStart - 3600000}> 1 hour before </option>
                  <option value = {86400000} disabled = {Date.now() > newStart - 86400000}> 1 day before </option>
                </select>

              </h1>

            </div>

          </div>

          <div className="eventTimingDetails">

            <div>
              <h1>Title: </h1>
              <textarea 
                className="box"
                type="text"
                value={CurrentEvent["title"] ?? ""}
                onChange={(e) => {
                  setCurrentEvent((prev) => ({
                    ...prev,
                    "title": e.target.value
                  }));
                }}
                placeholder="Untitled"
              />
            </div>

            <div>
              <h1>Additional Details:</h1>
              <textarea
                className="box"
                type="text"
                value={CurrentEvent["details"] ?? ""}
                onChange={(e) => {
                  setCurrentEvent((prev) => ({
                    ...prev,
                    "details": e.target.value
                  }));
                }}
                placeholder=""
              />
            </div>
          </div>
      
      </div>

      
      <div className="buttonrow">
        <Link to = "/home" className="buttonActive" onClick = {() => setCurrentEvent({})}>Cancel</Link>
        <Link to = "/home" className="buttonActive" onClick = {() => confirm()}>Confirm and Save Event</Link>
      </div>

    </div>

  );

}

export default EditingFlag;