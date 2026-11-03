import {useState} from "react";

import { endDateKey, monthKey, startDateKey, yearKey } from "../constants.js";
import { usePeriodData } from "../providers/PeriodDataProvider.jsx";

import "./EditingFlag.css";

function EditingFlag({dateToEdit, setDateToEdit}) {

  const {PeriodData, setPeriodData} = usePeriodData();
  const [newEvent, setNewEvent] = useState({"start": dateToEdit, "end": -1, "title": ""})

  const dateString = new Date(dateToEdit).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  const [month, setMonth] = useState(new Date(dateToEdit).getMonth());
  const [year, setYear] = useState(new Date(dateToEdit).getFullYear());
  
  const daysInMonth = new Date(year, month + 1,0).getDate();
  const monthName = new Date(2000, month).toLocaleString("en-US", {
    month: "long"
  });




  const addEventEndDate = (currDate) => {

    setNewEvent(prev => ({

      ...prev,

      "end": currDate

    }));

  }

  const confirm = () => {

    setPeriodData(prev => [
        ...prev,
        newEvent
    ]);

    setDateToEdit(-1);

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

    <div className="screenFloatingFlag">
      <div className="eventClipboard">
        <h1>Adding an event for: {dateString}</h1>

        <h2>Event: </h2>
        <input/>

        <div>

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

                currDate >= dateToEdit ? (

                  <div 
                    key={num} 
                    className= {currDate === dateToEdit ?  "calendarCellCurrent"
                      : currDate > dateToEdit && (newEvent["end"] !== -1 && currDate <= newEvent["end"]) ? "calendarCellCurrent" 
                      : "calendarCellPast"}
                    onClick={() => addEventEndDate(currDate)}
                  >
                    <p>{num}</p>
                  </div>

                ) : (

                  <div 
                    key={num} 
                    className= "calendarCellPast"
                  >
                    <p>{num}</p>
                  </div>

                )

              )

            })}

          </div>

          <div className="buttonrow">
            <button onClick = {() => backMonth()}>Last</button>
            <button onClick = {() => forwardMonth()}>Next</button>
          </div>

        </div>
          
      </div>
      
      <div className="buttonrow">
        <button onClick = {() => setDateToEdit(-1)}>Cancel</button>
        <button onClick = {() => confirm()}>Confirm Event</button>
      </div>

    </div>

  );

}

export default EditingFlag;