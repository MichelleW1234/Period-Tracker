import {useState} from "react";

import { usePeriodData } from "../providers/PeriodDataProvider.jsx";
import { useCurrentDate } from "../providers/CurrentDateProvider.jsx";

import OptionsFlag from "./OptionsFlag.jsx";

import "./Homescreen.css";
import { useEventInformer } from "../providers/EventInformerProvider.jsx";



function Homescreen() {

  const {PeriodData, setPeriodData} = usePeriodData();
  const {CurrentDate, setCurrentDate} = useCurrentDate();
  const {EventInformer, setEventInformer} = useEventInformer();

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

      {CurrentDate !== -1 && 
        <OptionsFlag/>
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

              const date = new Date(year, month, num).getTime();
              const events = Object.entries(PeriodData).some(event => date >= event[1]["startDate"] && date <= event[1]["endDate"]);

              return (

                <div 
                  key={num}
                  className={date === todayDate && events ?
                              "calendarCellCurrentEvents"
                              : date === todayDate ? 
                              "calendarCellCurrent"
                              : events ? 
                              "calendarCellOtherEvents"
                              : "calendarCellOther"
                            }
                  onClick = {() => setCurrentDate(date)}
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

      <div className="todoList">
        <h1> Active Events: </h1>

        {EventInformer.map((event, index) => (

          event["status"] ? (

            <h2 key = {index} className="test">{PeriodData[event["id"]]["title"]}</h2>

          ) : (

            null

          )

        ))}
          
      </div>
    </>
  );
}

export default Homescreen;