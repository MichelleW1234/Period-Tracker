import {useState, useEffect, useRef} from "react";

import { usePeriodData } from "../providers/PeriodDataProvider.jsx";
import { useCurrentDate } from "../providers/CurrentDateProvider.jsx";

import OptionsFlag from "./OptionsFlag.jsx";

import "./Homescreen.css";
import { useEventInformer } from "../providers/EventInformerProvider.jsx";
import { useTask } from "../providers/TaskProvider.jsx";
import { useTaskInformer } from "../providers/TaskInformerProvider.jsx";



function Homescreen() {

  const {PeriodData, setPeriodData} = usePeriodData();
  const {CurrentDate, setCurrentDate} = useCurrentDate();
  const {EventInformer, setEventInformer} = useEventInformer();
  const {Task, setTask} = useTask();
  const {TaskInformer, setTaskInformer} = useTaskInformer();

  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [holidays, setHolidays] = useState([]);
  const [holiday, setHoliday] = useState("");
  const [error, setError] = useState("");

  const daysInMonth = new Date(year, month + 1,0).getDate();
  const monthName = new Date(2000, month).toLocaleString("en-US", {
    month: "long"
  });

  const today = new Date();
  const todayDate = new Date(today.getFullYear(),today.getMonth(), today.getDate()).getTime();
  const tasksToday = Object.entries(Task).filter(([id, task]) => task["date"] === todayDate).length;

  const adoption_TimeoutRef= useRef(null);

  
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

  const errorMessageTimer = () => {
  
    setError("ERROR: Failed to retrieve holidays.");

    if (adoption_TimeoutRef.current) {
        clearTimeout(adoption_TimeoutRef.current);
    }

    adoption_TimeoutRef.current = setTimeout(() => {
        setError("");
        adoption_TimeoutRef.current = null;
    }, 5000); 
    
  }

  
  return (

    <>

      {CurrentDate !== -1 && 
        <OptionsFlag
          holiday = {holiday}
          setHoliday = {setHoliday}
        />
      }

      <div className="screen">

        <div className="buttonrow">
          <button className="buttonActive" onClick = {() => backMonth()}>&#11013;</button>
        
        <div className="calendarOuter">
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

            {Array.from({ length: 6 }, (_, row) => (
              Array.from({ length: 7 }, (_, col) => {

                const blanks = new Date(year, month, 1).getDay();
                const date = new Date(year, month, row*7 + col + 1 - blanks).getTime();
                const events = Object.entries(PeriodData).filter(([id, event]) =>
                                new Date(date).toLocaleDateString() >= new Date(event["startDate"]).toLocaleDateString()
                                && new Date(date).toLocaleDateString() <= new Date(event["endDate"]).toLocaleDateString()
                                && Date.now() <= event["endDate"]
                              ).length;
                const tasks = Object.entries(Task).filter(([id, task]) =>
                                new Date(date).toLocaleDateString() === new Date(task["date"]).toLocaleDateString()
                              ).length;

                const todayHoliday = holidays.find(holiday => holiday.date.getTime() === date);

                return (

                  row*7 + col + 1 <= blanks ? (

                    blanks !== 0 ? (

                      <div
                        key={row + "&" + col} 
                        className="calendarCellBlank">
                      </div>

                    ) : (

                      null

                    )

                  ) : row*7 + col + 1 <= daysInMonth + blanks ? (

                    <div 
                      key={row + "&" + col} 
                      className={ date === todayDate ? 
                                  "calendarCellCurrent"
                                  : "calendarCellOther"
                                }
                      onClick = {() => {
                        setCurrentDate(date);
                        setHoliday(
                          
                          todayHoliday !== undefined ? 
                          todayDate.name
                          : ""

                        );
                      }}
                    >

                      {date >= todayDate && (events > 0 || tasks > 0) ? (

                        <div className="calendarCellEventsAvailable"></div>

                      ) : (

                        null

                      )}

                      {todayHoliday !== undefined ? (

                        <p className="calendarCellHoliday">{todayHoliday.name.length > 7 ? todayHoliday.name.slice(0, 7) + "..." : todayHoliday.name}</p>

                      ) : (

                        null

                      )}
                      
                      <h1>{row*7 + col + 1 - blanks}</h1>
                    </div>

                  ) : (

                    <div 
                      key={row + "&" + col} 
                      className= "calendarCellFiller"
                    >
                    </div>

                  )

                )

              })
            ))}

          </div>
        </div>

          <button className="buttonActive" onClick = {() => forwardMonth()}>&#11157;</button>
        </div>
        
      </div>

      {EventInformer.length > 0 ? (

        <div className="eventList">

          <h1> Your Reminders: </h1>

          {EventInformer.map((id, index) => (

            <div key = {index} className="eventListCard">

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

              <button className="deleteButton" onClick={() => {

                setEventInformer(prev => {
                    let copy = [...prev];
                    copy.splice(index, 1);
                    return copy;
                });

                setPeriodData(prev => ({
                    ...prev,
                    [id]: {
                        ...prev[id],
                        ["remind"]: -1
                    }
                }));
                
              }}> X </button>
            </div>

          ))}
            
        </div>

      ) : (

        null

      )}


      {TaskInformer["cleared"] === false ? (

        <div className="todoListCard">
        
          <h1> You have {tasksToday} tasks for today. </h1>

          <button className="deleteButton" onClick = {() => setTaskInformer(prev => ({

            ...prev,
            ["cleared"]: true

          }))}> X </button>

        </div>

      ) : (

        null

      )}


      <h2 className="error">{error}</h2>

    </>
  );
}

export default Homescreen;