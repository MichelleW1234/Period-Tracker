import {useState} from "react";
import { Link } from "react-router-dom";

import { endDateKey, monthKey, startDateKey, yearKey } from "../constants.js";
import { usePeriodData } from "../providers/PeriodDataProvider.jsx";
import { useCurrentEvent } from "../providers/CurrentEventProvider.jsx";
import { useCurrentDate } from "../providers/CurrentDateProvider.jsx";

import OptionsFlag from "./OptionsFlag.jsx";

import "./Homescreen.css";


function Homescreen() {

  const [currDate, setCurrDate] = useState(-1);
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());

  const daysInMonth = new Date(year, month + 1,0).getDate();
  const monthName = new Date(2000, month).toLocaleString("en-US", {
    month: "long"
  });

  const today = new Date();
  const todayDate = new Date(today.getFullYear(),today.getMonth(), today.getDate()).getTime();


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

    <>

      {currDate !== -1 && 
        <OptionsFlag 
          currDate = {currDate}
          setCurrDate = {setCurrDate}
        />
      }

      <div className="screen">
        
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

                <div 
                  key={num} 
                  className={currDate === todayDate ?
                    "calendarCellCurrent"
                    : "calendarCellOther"}
                  onClick = {() => setCurrDate(currDate)}
                >
                  <h1>{num}</h1>
                </div>

              )

            })}

          </div>

        <div className="buttonrow">
          <button className="buttonActive" onClick = {() => backMonth()}>Last</button>
          <button className="buttonActive" onClick = {() => forwardMonth()}>Next</button>
        </div>
        
      </div>
</>
  );
}

export default Homescreen;