import {useState, useRef} from "react";

import { usePeriodData } from "../../../../providers/PeriodData/UsePeriodData.jsx";
import { useTime } from "../../../../providers/Time/UseTime.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../../../helpers/helpers.js";
import { cancelKey, confirmedCreationKey, selectKey, swipeKey } from "../../../../constants.js";

import "./EditingFlag.css";


function EditingFlag({currentDate, eventId, setEventId, setTab}) {

  const {PeriodData, setPeriodData} = usePeriodData();
  const {Time} = useTime();


  const [event, setEvent] = useState(eventId in PeriodData 
                            ? {"start": new Date(new Date(PeriodData[eventId]["startDate"]).getFullYear(), new Date(PeriodData[eventId]["startDate"]).getMonth(), new Date(PeriodData[eventId]["startDate"]).getDate()).getTime(), 
                                "startTime": new Date(PeriodData[eventId]["startDate"]).toLocaleTimeString("en-US", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                    hour12: false
                                    }), 
                                "end": new Date(new Date(PeriodData[eventId]["endDate"]).getFullYear(), new Date(PeriodData[eventId]["endDate"]).getMonth(), new Date(PeriodData[eventId]["endDate"]).getDate()).getTime(), 
                                "endTime": new Date(PeriodData[eventId]["endDate"]).toLocaleTimeString("en-US", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                    hour12: false
                                    }), 
                                "title": PeriodData[eventId]["title"],
                                "remind": PeriodData[eventId]["remind"],
                                "reminderTriggered": PeriodData[eventId]["reminderTriggered"],
                                "details": PeriodData[eventId]["details"]
                              }
                            : {"start": currentDate, 
                              "startTime": "00:00", 
                              "end": currentDate, 
                              "endTime": "23:59", 
                              "title": "Untitled", 
                              "remind": -1, 
                              "reminderTriggered": false, 
                              "details": ""}
                            );
  const [month, setMonth] = useState(new Date(event["start"]).getMonth());
  const [year, setYear] = useState(new Date(event["start"]).getFullYear());

  const daysInMonth = new Date(year, month + 1,0).getDate();
  const monthName = new Date(2000, month).toLocaleString("en-US", {
    month: "long"
  });
  const blanks = new Date(year, month, 1).getDay();
  const newStart = Object.keys(event).length > 0 ? new Date(event["start"]).setHours(...event["startTime"].split(":").map(Number)) : -1;
  const newEnd = Object.keys(event).length > 0 ? new Date(event["end"]).setHours(...event["endTime"].split(":").map(Number)) : -1;


  const oldEvent = useRef(event);
  const areEqual = (obj1, obj2) => {

    return Object.keys(obj1).length === Object.keys(obj2).length
        && Object.keys(obj1).every(key => obj1[key] === obj2[key]);

  };
  const isUnchanged = eventId in PeriodData ? areEqual(oldEvent.current, event) : false;


  

  
  const addEventEndDate = (currDate) => {

    helpers_Player_UIIndicatorSounds(selectKey);

    setEvent(prev => ({

      ...prev,

      "end": currDate

    }));

  }


  const confirm = () => {

    helpers_Player_UIIndicatorSounds(confirmedCreationKey);

    setPeriodData(prev => ({
        ...prev,
        [eventId]: {
          "startDate": newStart,
          "endDate": newEnd,
          "title": event["title"] === "" ? "Untitled" : event["title"],
          "remind": event["remind"],
          "reminderTriggered": newStart - event["remind"] > Time || event["remind"] === -1 ? false : event["reminderTriggered"],
          "details" : event["details"]
        }
    }));

    setEventId(-1);

  }

  const backMonth = () => {

    helpers_Player_UIIndicatorSounds(swipeKey);

    if (month === 0) {

      setMonth(11);
      setYear(prev => prev - 1);

    } else {

      setMonth(prev => prev -1);

    }

  }

  const forwardMonth = () => {

    helpers_Player_UIIndicatorSounds(swipeKey);

    if (month === 11) {

      setMonth(0);
      setYear(prev => prev + 1);

    } else {

      setMonth(prev => prev + 1);

    }

  }


  
  return (

          <div className="eventTimingStuff">

              <div className="eventCheckList">

                <div className="eventDetails">
                  <h1>Set End Date:</h1>

                  <div className="miniCalendarRow">

                    <button className="longCalendarButton backward" onClick = {() => backMonth()}>&#11013;</button>

                    <div className="miniCalendarOuter">

                      <h2>{monthName} {year}</h2>

                      <div className="miniCalendarDates">
                        <h2 className="calendarDate">Su</h2>
                        <h2 className="calendarDate">Mo</h2>
                        <h2 className="calendarDate">Tu</h2>
                        <h2 className="calendarDate">We</h2>
                        <h2 className="calendarDate">Th</h2>
                        <h2 className="calendarDate">Fr</h2>
                        <h2 className="calendarDate">Sat</h2>
                      </div>

                      <div className = "miniCalendar">

                        {Array.from({ length: blanks }, (_, index) => {

                          return(

                            blanks !== 0 ? (

                              <div
                                key={index} 
                                className="miniCalendarBoxFiller">
                              </div>

                            ) : (

                              null

                            )

                          )

                        })}

                        {Array.from({ length: 42 - blanks }, (_, index) => index + 1).map(index => {

                          const currDate = new Date(year, month, index).getTime();

                          return (

                            index <= daysInMonth ? (

                              currDate >= event["start"] ? (

                                <div 
                                  key={index} 
                                  className= {currDate === event["start"] ?  "miniCalendarBoxInteractiveMarked"
                                    : currDate > event["start"] && (event["end"] !== -1 && currDate <= event["end"]) ? "miniCalendarBoxInteractiveMarked" 
                                    : "miniCalendarBoxInteractiveUnmarked"}
                                  onClick={() => addEventEndDate(currDate)}
                                >
                                  <p>{index}</p>
                                </div>

                              ) : (

                                <div 
                                  key={index} 
                                  className= "miniCalendarBoxNoninteractive"
                                >
                                  <p>{index}</p>
                                </div>

                              )

                            ) : (

                              <div 
                                key={index} 
                                className= "miniCalendarBoxFiller"
                              >
                              </div>

                            )

                          )
                        
                        })}

                      </div>
                      
                    </div>

                    <button className="longCalendarButton forward" onClick = {() => forwardMonth()}>&#11157;</button>
                    
                  </div>
                </div>

                <div className="eventCalendar">

                  <div className="eventDetails">
                    <h1> Start Time: </h1>
                    <input 
                      className="input"
                      type="time"
                      value={event["startTime"] ?? ""}
                      onClick = {(e) => {
                        helpers_Player_UIIndicatorSounds(selectKey);
                      }}
                      onChange={(e) => {

                        helpers_Player_UIIndicatorSounds(selectKey);
                        setEvent((prev) => ({
                          ...prev,
                          "startTime": e.target.value || "00:00",
                        }));

                      }}
                    />
                    
                  </div>

                  <div className="eventDetails">
                    <h1>End Time:</h1>
                      <input 
                        className="input"
                        type="time"
                        value={event["endTime"] ?? ""}
                        onClick = {(e) => {
                          helpers_Player_UIIndicatorSounds(selectKey);
                        }}
                        onChange={(e) => {
                          
                          helpers_Player_UIIndicatorSounds(selectKey);
                          setEvent((prev) => ({
                            ...prev,
                            "endTime": e.target.value  || "00:00",
                          }));

                        }}
                      />
                  </div>

                  <div className="eventDetails">
                    <h1> Set a Reminder: </h1>
                    <select 
                      className="input"
                      value = {event["remind"]} 
                      onClick = {(e) => {
                        helpers_Player_UIIndicatorSounds(selectKey);
                      }}
                      onChange = {(e) => {
                        
                        helpers_Player_UIIndicatorSounds(selectKey);
                        setEvent((prev) => ({
                                          ...prev,
                                          "remind": Number(e.target.value),
                                        }))

                      }}

                    >
                      <option value = {-1} disabled = {Time > newStart}> No reminder </option>
                      <option value = {0} disabled = {Time > newStart}> At time of event </option>
                      <option value = {1800000} disabled = {Time > newStart - 1800000}> 30 minutes before </option>
                      <option value = {3600000} disabled = {Time > newStart - 3600000}> 1 hour before </option>
                      <option value = {86400000} disabled = {Time > newStart - 86400000}> 1 day before </option>
                    </select>
                  </div>

                </div>

              </div>

              <div className="eventTimingDetails">

                <div className="eventDetailsText">
                  <h1>Title: </h1>
                  <textarea 
                    className="box"
                    type="text"
                    value={event["title"] ?? ""}
                    onChange={(e) => {
                      setEvent((prev) => ({
                        ...prev,
                        "title": e.target.value
                      }));
                    }}
                    placeholder="Untitled"
                  />
                </div>

                <div className="eventDetailsText">
                  <h1>Additional Details:</h1>
                  <textarea
                    className="box"
                    type="text"
                    value={event["details"] ?? ""}
                    onChange={(e) => {
                      setEvent((prev) => ({
                        ...prev,
                        "details": e.target.value
                      }));
                    }}
                    placeholder=""
                  />
                </div>
            </div>

            <div className="buttonrow">

              <div className="buttonrow">

                <button className="buttonActive" onClick = {() => {

                  helpers_Player_UIIndicatorSounds(cancelKey);
                  setEventId(-1);
                  setTab(0);

                }}>Back</button>

                {isUnchanged ? (

                  <button className="buttonInactive">Save </button>

                ) : (

                  <button className="buttonActive Save" onClick = {() => {
                    
                    confirm();
                    setTab(0);
                      
                  }}>Save </button>

                )}

              </div>
    
            </div>
          
          </div>

  );

}

export default EditingFlag;