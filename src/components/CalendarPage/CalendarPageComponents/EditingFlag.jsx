import {useState} from "react";

import { usePeriodData } from "../../../providers/PeriodData/UsePeriodData.jsx";
import { useEventInformer } from "../../../providers/EventInformer/UseEventInformer.jsx";
import { useTime } from "../../../providers/Time/UseTime.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";
import { buttonClickKey, confirmedCreationKey, selectKey, swipeKey } from "../../../constants.js";

import useKeyboardShortcut from "../../../hooks/useKeyboardShortcut.js";

import "./EditingFlag.css";


function EditingFlag({event, setEvent, setTab}) {

  const {setPeriodData} = usePeriodData();
  const {setEventInformer} = useEventInformer();
  const {Time} = useTime();

  const [month, setMonth] = useState(new Date(event["start"]).getMonth());
  const [year, setYear] = useState(new Date(event["start"]).getFullYear());

  const daysInMonth = new Date(year, month + 1,0).getDate();
  const monthName = new Date(2000, month).toLocaleString("en-US", {
    month: "long"
  });
  const blanks = new Date(year, month, 1).getDay();

  const newStart = Object.keys(event).length > 0 ? new Date(event["start"]).setHours(...event["startTime"].split(":").map(Number)) : -1;
  const newEnd = Object.keys(event).length > 0 ? new Date(event["end"]).setHours(...event["endTime"].split(":").map(Number)) : -1;




  useKeyboardShortcut("ArrowLeft", () => {
  
    backMonth();

  },
      ".backward"
  );

  useKeyboardShortcut("ArrowRight", () => {
  
    forwardMonth();

  },
      ".forward"
  );
  

  
  const addEventEndDate = (currDate) => {

    helpers_Player_UIIndicatorSounds(selectKey);

    setEvent(prev => ({

      ...prev,

      "end": currDate

    }));

  }


  const confirm = () => {

    helpers_Player_UIIndicatorSounds(confirmedCreationKey);

    if (event["id"] === -1) {

      const newId = crypto.randomUUID(); 

      setPeriodData(prev => ({
        ...prev,
        [newId]: {
            "startDate": newStart,
            "endDate": newEnd,
            "title": event["title"] === "" ? "Untitled" : event["title"],
            "remind": event["remind"],
            "reminderTriggered": false,
            "details" : event["details"]
        }
      }));

    } else {

      setPeriodData(prev => ({
          ...prev,
          [event["id"]]: {
            "startDate": newStart,
            "endDate": newEnd,
            "title": event["title"] === "" ? "Untitled" : event["title"],
            "remind": event["remind"],
            "reminderTriggered": newStart - event["remind"] > Time ? false : event["reminderTriggered"],
            "details" : event["details"]
          }
      }));


      setEventInformer(prev => {

        const copy = [...prev];

        // TODO: should i remove an event notification if the event no longer has a reminder (like I do for tasks) ????? 

        if (copy.includes(event["id"]) && (newStart - event["remind"] > Time)){

          return copy.filter(item => item !== event["id"]);

        } else {

          return copy;

        }

      });

    }

    setEvent({});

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

                <div className="miniCalendarRow">

                  <button className="longCalendarButton backward" onClick = {() => backMonth()}>&#11013;</button>
                  <div className="miniCalendarOuter">
                    <h1>{monthName} {year}</h1>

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

                <div className="eventCalendar">

                  <div className="eventDetails">
                    <h1>
                      Starts: {new Date(event["start"]).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                      })} at: 
                    </h1>
                    <input 
                        className="input"
                        type="time"
                        value={event["startTime"] ?? ""}
                        onChange={(e) => {

                          helpers_Player_UIIndicatorSounds(selectKey);
                          setEvent((prev) => ({
                            ...prev,
                            "startTime": e.target.value,
                            "reminderTriggered": false
                          }));

                        }}
                    />
                  </div>

                  <div className="eventDetails">
                    <h1>
                      Ends: {new Date(event["end"]).toLocaleDateString("en-US", {
                              month: "long",
                              day: "numeric",
                              year: "numeric"
                            })} at: 
                    </h1>

                    <input 
                      className="input"
                      type="time"
                      value={event["endTime"] ?? ""}
                      onChange={(e) => {
                        
                        helpers_Player_UIIndicatorSounds(selectKey);
                        setEvent((prev) => ({
                          ...prev,
                          "endTime": e.target.value
                        }));

                      }}
                    />
                  </div>

                  <div className="eventDetails">
                  <h1> Set a Reminder: </h1>
                    <select 
                      className="input"
                      value = {event["remind"]} 
                      onChange = {(e) => {
                        
                        helpers_Player_UIIndicatorSounds(selectKey);
                        setEvent((prev) => ({
                                          ...prev,
                                          "remind": Number(e.target.value),
                                          "reminderTriggered": false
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

                    helpers_Player_UIIndicatorSounds(buttonClickKey);
                    setEvent({});
                    setTab(0);

                }}>Cancel</button>

                <button className="buttonActive" onClick = {() => {
                    
                  confirm();
                  setTab(0);
                    
                }}>Confirm and Save Task</button>

              </div>
    
            </div>
          
          </div>

  );

}

export default EditingFlag;