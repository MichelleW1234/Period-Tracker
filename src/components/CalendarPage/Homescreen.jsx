import {useState, useEffect, useRef} from "react";

import OptionsFlag from "./CalendarPageComponents/OptionsFlag.jsx";

import { usePeriodData } from "../../providers/PeriodData/UsePeriodData.jsx";
import { useTask } from "../../providers/Task/UseTask.jsx";
import { useTime } from "../../providers/Time/UseTime.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";
import { selectKey, swipeKey } from "../../constants.js";

import useKeyboardShortcut from "../../hooks/useKeyboardShortcut.js";

import "./Homescreen.css";



function Homescreen() {

  const {PeriodData} = usePeriodData();
  const {Task} = useTask();
  const {dayNow} = useTime();

  const [currentDate, setCurrentDate] = useState(-1);
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [holidays, setHolidays] = useState([]);
  const [holiday, setHoliday] = useState("");
  const [error, setError] = useState("");

  const daysInMonth = new Date(year, month + 1,0).getDate();
  const monthName = new Date(2000, month).toLocaleString("en-US", {
    month: "long"
  });
  const blanks = new Date(year, month, 1).getDay();



  const timeoutRef= useRef(null);



  useKeyboardShortcut("ArrowLeft", () => {
  
    if(currentDate === -1) {

      backMonth();
      
    }

  },
      ".backward"
  );

  useKeyboardShortcut("ArrowRight", () => {
  
    if(currentDate === -1) {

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

  

  
  return (

    <>

      {currentDate !== -1 && 
        <OptionsFlag
          currentDate = {currentDate}
          setCurrentDate = {setCurrentDate}
          holiday = {holiday}
          setHoliday = {setHoliday}
        />
      }

      <div className="content">

        <div className="calendarRow">

          <button className="buttonActive backward" onClick = {() => backMonth()}>&#11013;</button>
          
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

      <h2 className="error">{error}</h2>
      
    </>
  );


}

export default Homescreen;