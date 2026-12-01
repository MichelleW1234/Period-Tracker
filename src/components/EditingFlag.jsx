import {useState} from "react";
import {useNavigate, Link } from "react-router-dom";

import { usePeriodData } from "../providers/UsePeriodData.jsx";
import { useCurrentEvent } from "../providers/UseCurrentEvent.jsx";

import "./EditingFlag.css";
import { useEventInformer } from "../providers/UseEventInformer.jsx";
import { useTime } from "../providers/UseTime.jsx";
import { helpers_Player_UIIndicatorSounds } from "../helpers/helpers.js";
import { cancelKey, confirmedCreationKey, selectKey, swipeKey } from "../constants.js";
import { useTimer } from "../providers/UseTimer.jsx";

import useKeyboardShortcut from "../hooks/useKeyboardShortcut.js";

function EditingFlag() {

  const {setPeriodData} = usePeriodData();
  const {CurrentEvent, setCurrentEvent} = useCurrentEvent();
  const {setEventInformer} = useEventInformer();
  const {Time} = useTime();
  const {Timer, setTimer} = useTimer();

  const [month, setMonth] = useState(new Date(CurrentEvent["start"]).getMonth());
  const [year, setYear] = useState(new Date(CurrentEvent["start"]).getFullYear());

  const daysInMonth = new Date(year, month + 1,0).getDate();
  const monthName = new Date(2000, month).toLocaleString("en-US", {
    month: "long"
  });
  const blanks = new Date(year, month, 1).getDay();

  const newStart = Object.keys(CurrentEvent).length > 0 ? new Date(CurrentEvent["start"]).setHours(...CurrentEvent["startTime"].split(":").map(Number)) : -1;
  const newEnd = Object.keys(CurrentEvent).length > 0 ? new Date(CurrentEvent["end"]).setHours(...CurrentEvent["endTime"].split(":").map(Number)) : -1;

  const navigate = useNavigate();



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
  
  useKeyboardShortcut("Escape", () => {
  
    helpers_Player_UIIndicatorSounds(cancelKey);
    setCurrentEvent({});
    navigate("/home");
        
  },
      ".cancel"
  );


  useKeyboardShortcut("Enter", () => {
  
    confirm();
    navigate("/home");
        
  },
    ".ConfirmAndSaveEvent"
  );
  
  

  
  const addEventEndDate = (currDate) => {

    helpers_Player_UIIndicatorSounds(selectKey);

    setCurrentEvent(prev => ({

      ...prev,

      "end": currDate

    }));

  }


  const confirm = () => {

    helpers_Player_UIIndicatorSounds(confirmedCreationKey);

    if (CurrentEvent["id"] === -1) {

      const newId = crypto.randomUUID(); 

      setPeriodData(prev => ({
        ...prev,
        [newId]: {
            "startDate": newStart,
            "endDate": newEnd,
            "title": CurrentEvent["title"] === "" ? "Untitled" : CurrentEvent["title"],
            "remind": CurrentEvent["remind"],
            "reminderTriggered": CurrentEvent["reminderTriggered"],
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
            "reminderTriggered": CurrentEvent["reminderTriggered"],
            "details" : CurrentEvent["details"]
          }
      }));

      if (newStart - CurrentEvent["remind"] > Time){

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

    <>

      <div className="navigationalElement screen">

        <div className="content">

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

                    <div key={month + "-" + year} className = "navigationalElement miniCalendar">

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

                            currDate >= CurrentEvent["start"] ? (

                              <div 
                                key={index} 
                                className= {currDate === CurrentEvent["start"] ?  "miniCalendarBoxInteractiveMarked"
                                  : currDate > CurrentEvent["start"] && (CurrentEvent["end"] !== -1 && currDate <= CurrentEvent["end"]) ? "miniCalendarBoxInteractiveMarked" 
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
                      Starts: {new Date(CurrentEvent["start"]).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                      })} at: 
                    </h1>
                    <input 
                        className="input"
                        type="time"
                        value={CurrentEvent["startTime"] ?? ""}
                        onChange={(e) => {

                          helpers_Player_UIIndicatorSounds(selectKey);
                          setCurrentEvent((prev) => ({
                            ...prev,
                            "startTime": e.target.value,
                            "reminderTriggered": false
                          }));

                        }}
                    />
                  </div>

                  <div className="eventDetails">
                    <h1>
                      Ends: {new Date(CurrentEvent["end"]).toLocaleDateString("en-US", {
                              month: "long",
                              day: "numeric",
                              year: "numeric"
                            })} at: 
                    </h1>

                    <input 
                      className="input"
                      type="time"
                      value={CurrentEvent["endTime"] ?? ""}
                      onChange={(e) => {
                        
                        helpers_Player_UIIndicatorSounds(selectKey);
                        setCurrentEvent((prev) => ({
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
                      value = {CurrentEvent["remind"]} 
                      onChange = {(e) => {
                        
                        helpers_Player_UIIndicatorSounds(selectKey);
                        setCurrentEvent((prev) => ({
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

                <div className="eventDetailsText">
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
        
        </div>
        
        <div className="buttonrow">
          <Link to = "/home" className="buttonActive cancel" onClick = {() => {
            
            helpers_Player_UIIndicatorSounds(cancelKey);
            setCurrentEvent({});
          
          }}>Cancel</Link>
          <Link to = "/home" className="buttonActive ConfirmAndSaveEvent" onClick = {() => confirm()}>Confirm and Save Event</Link>
        </div>

      </div>

      {Object.keys(Timer).length !== 0 ? (

        <div className="timerClock">
          Timer!!!!!!
        </div>
        
      ) : (

        null

      )}
    
    </>

  );

}

export default EditingFlag;