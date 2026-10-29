import { endDateKey, monthKey, startDateKey, yearKey } from "../constants.js";
import { usePeriodData } from "../providers/PeriodDataProvider.jsx";
import {useMonth} from "./../providers/MonthProvider.jsx";

import "./Homescreen.css";

function Homescreen() {

  const {Month, setMonth} = useMonth();
  const {PeriodData, setPeriodData} = usePeriodData();

  const daysInMonth = new Date(new Date().getFullYear(), Month[monthKey] + 1,0).getDate();
  const monthName = new Date(2000, Month[monthKey]).toLocaleString("en-US", {
    month: "long"
  });


  const choosingDate = (currDate) => {

    setPeriodData(prev => {

      const value = prev.find(dict => currDate.getTime() === dict[startDateKey].getTime() || currDate.getTime() === dict[endDateKey].getTime());

      if (value){

        if (prev[value][startDateKey].getTime() === currDate) {

          prev[value][startDateKey] = null;

        } else {

          prev[value][endDateKey] = null; // set to average length instead?

        }

      } else {


        

      }

    });
  

  }

  const backMonth = () => {

    if (Month[monthKey] === 0) {

      setMonth(prev => ({

        [monthKey]: 11,
        [yearKey]: prev[yearKey] - 1

      }));

    } else {

      setMonth(prev => ({

        ...prev,
        [monthKey]: prev[monthKey] - 1,

      }));

    }

  }

    const forwardMonth = () => {

    if (Month[monthKey] === 11) {

      setMonth(prev => ({

        [monthKey]: 0,
        [yearKey]: prev[yearKey] + 1

      }));

    } else {

      setMonth(prev => ({

        ...prev,
        [monthKey]: prev[monthKey] + 1,

      }));

    }

  }

  
  return (
    <div className="screen">
      <h1>Your Period Tracker:</h1>
      <h2>{monthName} {Month[yearKey]}</h2>

      <div className = "calendar">

        {Array.from({ length: daysInMonth }).map((_, num) => {

          const currDate = new Date(Month[yearKey], Month[monthKey], num);
          const exists = PeriodData.some(item =>
            item[startDateKey].getTime() >= currDate.getTime() && item[endDateKey].getTime() <= currDate.getTime()
          );

          return (

            exists ? (

              <div key={num + 1} className="calendarCellOccupied" onClick = {() => choosingDate(currDate)}>
                <p>{num + 1}</p>
              </div>

            ) : (

              <div key={num + 1} className="calendarCell" onClick = {() => choosingDate(currDate)}>
                <p>{num + 1}</p>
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
  );
}

export default Homescreen;