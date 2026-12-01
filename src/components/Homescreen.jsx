import {useState, useEffect, useRef} from "react";
import { usePeriodData } from "../providers/UsePeriodData.jsx";
import { useCurrentDate } from "../providers/UseCurrentDate.jsx";

import { Link } from "react-router-dom";

import OptionsFlag from "./OptionsFlag.jsx";

import "./Homescreen.css";
import { useEventInformer } from "../providers/UseEventInformer.jsx";
import { useTask } from "../providers/UseTask.jsx";
import { useTaskInformer } from "../providers/UseTaskInformer.jsx";
import { useTime } from "../providers/UseTime.jsx";
import { helpers_Player_UIIndicatorSounds } from "../helpers/helpers.js";
import { buttonClickKey, deleteEntryKey, selectKey, swipeKey } from "../constants.js";

import useKeyboardShortcut from "../hooks/useKeyboardShortcut.js";
import TaskSearch from "./TaskSearch.jsx";
import EventSearch from "./EventSearch.jsx";



function Homescreen() {

  const {PeriodData} = usePeriodData();
  const {CurrentDate, setCurrentDate} = useCurrentDate();
  const {EventInformer, setEventInformer} = useEventInformer();
  const {Task} = useTask();
  const {TaskInformer, setTaskInformer} = useTaskInformer();
  const {dayNow} = useTime();

  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [holidays, setHolidays] = useState([]);
  const [holiday, setHoliday] = useState("");
  const [error, setError] = useState("");
  const [eventSearchActive, setEventSearchActive] = useState(false);
  const [taskSearchActive, setTaskSearchActive] = useState(false);

  const daysInMonth = new Date(year, month + 1,0).getDate();
  const monthName = new Date(2000, month).toLocaleString("en-US", {
    month: "long"
  });
  const blanks = new Date(year, month, 1).getDay();
  const tasksToday = [...new Set(Object.values(Task).filter(task => task["date"] <= dayNow && task["status"] === false).map(task => task["date"]))]
                        .map(date => ({
                          date: date,
                          length: Object.values(Task).filter(task => task["date"] === date && task["status"] === false).length
                        }));

  const timeoutRef= useRef(null);

  useKeyboardShortcut("ArrowLeft", () => {
  
    if(CurrentDate === -1) {

      backMonth();
      
    }

  },
      ".backward"
  );

  useKeyboardShortcut("ArrowRight", () => {
  
    if(CurrentDate === -1) {

      forwardMonth();

    }

  },
      ".forward"
  );



  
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

  const errorMessageTimer = () => {
  
    setError("ERROR: Failed to retrieve holidays.");

    if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
        setError("");
        timeoutRef.current = null;
    }, 5000); 
    
  }

  useEffect(() => {
    
    async function getHolidays() {

        const response = await fetch(
            `https://date.nager.at/api/v3/PublicHolidays/${year}/US`
        );

        if (!response.ok) {
            errorMessageTimer();
            throw new Error("Failed to retrieve holidays.");
        }

        const newHolidays = await response.json();
        const cleanedHolidays = newHolidays.map(holiday => ({
                                    date: new Date(holiday.date + "T00:00:00"),
                                    name: holiday.name
                                }));

        setHolidays(cleanedHolidays);

    }

    getHolidays();

  }, [year]);




  const openEventSearchBar = () => {
  
    helpers_Player_UIIndicatorSounds(buttonClickKey);
    setEventSearchActive(true);

  }


  const openTaskSearchBar = () => {
  
    helpers_Player_UIIndicatorSounds(buttonClickKey);
    setTaskSearchActive(true);

  }

  

  

  
  return (

    <>

      {CurrentDate !== -1 && 
        <OptionsFlag
          holiday = {holiday}
          setHoliday = {setHoliday}
        />
      }

      {eventSearchActive &&
      <EventSearch
        setEventSearchActive={setEventSearchActive}
      />}

      {taskSearchActive &&
      <TaskSearch
        setTaskSearchActive={setTaskSearchActive}
      />}

      <div className="navigationalElement screen">

        <div className = "NavBarContainer">

          <button className="buttonActive" onClick = {() => openEventSearchBar()}> Event Lookup </button>
          <button className="buttonActive" onClick = {() => openTaskSearchBar()}> Task Lookup </button>
          <Link to="/trash" className="buttonActive" onClick={() => helpers_Player_UIIndicatorSounds(buttonClickKey)}> Go to Trash </Link>

        </div>

        <div className="content">

          <div className="calendarRow">

            <button className="buttonActive backward" onClick = {() => backMonth()}>&#11013;</button>
            
            <div key={month + "-" + year} className="navigationalElement calendarOuter">

              <h1>{monthName} {year}</h1>

              <div className="calendarDates">
                <h2 className="calendarDate">Sunday</h2>
                <h2 className="calendarDate">Monday</h2>
                <h2 className="calendarDate">Tuesday</h2>
                <h2 className="calendarDate">Wednesday</h2>
                <h2 className="calendarDate">Thursday</h2>
                <h2 className="calendarDate">Friday</h2>
                <h2 className="calendarDate">Saturday</h2>
              </div>

              <div className = "calendar">

                {Array.from({ length: blanks }, (_, index) => {

                  return(

                    blanks !== 0 ? (

                      <div
                        key={index} 
                        className="calendarCellBlank">
                      </div>

                    ) : (

                      null

                    )

                  )

                })}

                {Array.from({ length: 42 - blanks }, (_, index) => index + 1).map(index => {

                  const date = new Date(year, month, index).getTime();
                  const events =  Object.entries(PeriodData).filter(([, event]) => 
                                    date <= new Date(new Date(event["endDate"]).getFullYear(), new Date(event["endDate"]).getMonth(), new Date(event["endDate"]).getDate()).getTime() &&
                                      date >= new Date(new Date(event["startDate"]).getFullYear(), new Date(event["startDate"]).getMonth(), new Date(event["startDate"]).getDate()).getTime()
                                  ).length;
                  const tasks = Object.entries(Task).filter(([, task]) => date === task["date"] && task["status"] === false).length;
                  const todayHoliday = holidays.find(holiday => holiday.date.getTime() === date);

                  return(

                    index <= daysInMonth ? (

                      <div 
                        key={index} 
                        className={date === dayNow ? 
                                    "calendarCellCurrent"
                                    : "calendarCellOther"
                                  }
                        onClick = {() => {
                          helpers_Player_UIIndicatorSounds(selectKey);
                          setCurrentDate(date);
                          setHoliday(todayHoliday !== undefined ? todayHoliday.name : "");
                        }}
                      >

                        {events > 0 || tasks > 0 ? (

                          date >= dayNow ? (

                            <div className="calendarCellEventsAvailable"></div>

                          ) : (

                            <div className="calendarCellEventsAvailablePast"></div>

                          )

                        ) : (

                          null

                        )}

                        {todayHoliday !== undefined ? (

                          <p className="calendarCellHoliday">{todayHoliday.name.length > 7 ? todayHoliday.name.slice(0, 7) + "..." : todayHoliday.name}</p>

                        ) : (

                          null

                        )}
                        
                        <h1>{index}</h1>
                      </div>

                    ) : (

                      <div 
                        key={index} 
                        className= "calendarCellFiller"
                      >
                      </div>

                    )

                  )

                })}

              </div>

            </div>

            <button className="buttonActive forward" onClick = {() => forwardMonth()}>&#11157;</button>
          
          </div>

        </div>
      
      </div>
      
      {EventInformer.length > 0 ? (

        <div className="eventList">

          <h1> Your Reminders: </h1>

          {EventInformer.map((id, index) => (

            <div key = {index} className="navigationalElement outerShell">

              <div className="eventListCard">

                <h1> {PeriodData[id]["title"].length > 50 ? PeriodData[id]["title"].slice(0, 50) + "..." : PeriodData[id]["title"]}</h1>
                  
                {PeriodData[id]["remind"] === 0 ? (
                  
                  <h2> Reminder Scheduled: right now</h2>

                ) : PeriodData[id]["remind"] === 1800000 ? (

                  <h2> Reminder Scheduled: in 30 minutes</h2>
                  
                ) : PeriodData[id]["remind"] === 3600000 ? (

                  <h2> Reminder Scheduled: in 1 hour</h2>

                ) : (

                  <h2> Reminder Scheduled: in 1 day</h2>

                )}
                
                <h2> 
                  Starts: {new Date(PeriodData[id]["startDate"]).toLocaleString("en-US", {
                                              month: "long",
                                              day: "numeric",
                                              year: "numeric",
                                              hour: "numeric",
                                              minute: "2-digit"
                                          })}
                </h2>
                
                <h2> Details: {PeriodData[id]["details"]} </h2>

              </div>

              <button className="deleteButton" onClick={() => {

                helpers_Player_UIIndicatorSounds(deleteEntryKey);

                setEventInformer(prev => {
                    let copy = [...prev];
                    copy.splice(index, 1);
                    return copy;
                });
                
              }}> X </button>
                
            </div>

          ))}

        </div>

      ) : (

        null

      )}


      {TaskInformer["cleared"] === false ? (

        <div className="tasks">

          <div className="outerShell">

            <div className="todoListCard">

              {tasksToday.length === 0 ? (

                <h1 key = {tasksToday} className="navigationalElement"> You have no pending tasks. </h1>

              ) : (
                  
                  <>

                    <h1> You have: </h1>

                    <div className="todoTaskList">
                      {tasksToday.map((item, index) => (
                        <h2 key={index} className="navigationalElement">
                          &bull; {item["length"]} pending task(s) for {new Date(item["date"]).toLocaleDateString("en-US", {
                                                                            month: "long",
                                                                            day: "numeric",
                                                                            year: "numeric"
                                                                        })}.
                        </h2>
                      ))}
                    </div>
                  
                </>
            
              )}

            </div>

            <button className="deleteButton" onClick = {() => {
        
              helpers_Player_UIIndicatorSounds(deleteEntryKey);
            
              setTaskInformer(prev => ({

                ...prev,
                ["cleared"]: true

              }));
            
            }}> X </button>

          </div>

        </div>

      ) : (

        null

      )}


      <h2 className="error">{error}</h2>

    </>
  );
}

export default Homescreen;