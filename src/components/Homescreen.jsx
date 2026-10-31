import {useState} from "react";

import { endDateKey, monthKey, startDateKey, yearKey } from "../constants.js";
import { usePeriodData } from "../providers/PeriodDataProvider.jsx";
import {useMonth} from "./../providers/MonthProvider.jsx";

import EditingFlag from "./EditingFlag.jsx";

import "./Homescreen.css";

function Homescreen() {

  const [dateToEdit, setDateToEdit] = useState(0);

  const {Month, setMonth} = useMonth();
  const {PeriodData, setPeriodData} = usePeriodData();

  const daysInMonth = new Date(Month[yearKey], Month[monthKey] + 1,0).getDate();
  const monthName = new Date(2000, Month[monthKey]).toLocaleString("en-US", {
    month: "long"
  });

  const today = new Date();
  const todayDate = new Date(today.getFullYear(),today.getMonth(), today.getDate()).getTime();

  const editingDate = (currDate) => {

    if (currDate === todayDate) {

      let averagePeriodLength;

      if (PeriodData.length === 0) {

        averagePeriodLength = 7 * 24 * 60 * 60 * 1000;

      } else {

        averagePeriodLength = PeriodData.reduce((sum, period) => {
          return sum + (period[endDateKey] - period[startDateKey]);
        }, 0)  / PeriodData.length;

      }

      setPeriodData(prev => {

        let copy = [...prev];

        copy.push({[startDateKey]: currDate, [endDateKey] : currDate + averagePeriodLength})

        return copy;

      });

    } else {

      setPeriodData(prev => {

        let copy = [...prev];

        const index = copy.findIndex(period => period[startDateKey] <= currDate && currDate <= period[endDateKey]);

        if (index !== -1){

          if (currDate === copy[index][startDateKey]){

            copy.splice(index, 1);

          } else {

            copy.splice(index, 1, {[startDateKey] : copy[index][startDateKey], [endDateKey] : currDate});

          }
          
        } else {

          const closestIndex = PeriodData.reduce((bestIndex, current, index) => {
              return Math.abs(current[endDateKey] - currDate) <
                    Math.abs(PeriodData[bestIndex][endDateKey] - currDate)
                  ? index
                  : bestIndex;
          }, 0);

          if (copy[closestIndex][startDateKey] > currDate){

            copy.splice(closestIndex, 1, {[startDateKey] : currDate, [endDateKey] : copy[closestIndex][endDateKey]});
            
          } else {

            copy.splice(closestIndex, 1, {[startDateKey] : copy[closestIndex][startDateKey], [endDateKey] : currDate});

          }

        }

        return copy;

      });

    }
  
  }


  const addingDate = (currDate) => {

    let averagePeriodLength;

    if (PeriodData.length === 0) {

      averagePeriodLength = 7 * 24 * 60 * 60 * 1000;

    } else {

      averagePeriodLength = PeriodData.reduce((sum, period) => {
        return sum + (period.endDate - period.startDate);
      }, 0);

    }
  

    setPeriodData(prev => {

      let copy = [...prev];

      copy.push({[startDateKey]: currDate, [endDateKey] : currDate + averagePeriodLength})

      return copy;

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

    <>
      {/*
      {dateToEdit !== -1 &&
        <EditingFlag
          dateToEdit = {dateToEdit}
          setDateToEdit = {setDateToEdit}
        />
      }
      */}
      <div className="screen">
        <h1>Your Period Tracker:</h1>
        <h2>{monthName} {Month[yearKey]}</h2>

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

            {Array.from({ length: new Date(Month[yearKey], Month[monthKey], 1).getDay()}).map((_, num) => {

              const isSunday = (new Date(Month[yearKey], Month[monthKey], 1).getDay()) === 0;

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

              const currDate = new Date(Month[yearKey], Month[monthKey], num).getTime();
              const exists = PeriodData.some(period => period[startDateKey] <= currDate && currDate <= period[endDateKey]);

              return (

                currDate > todayDate ? (

                  <div 
                  key={num} 
                  className="calendarCellUnchangeable">
                    <p>{num}</p>
                  </div>

                ) : currDate < todayDate ? (

                  exists ? (

                    <div
                      key={num} 
                      className="calendarCellOccupied"
                      onClick = {() => setDateToEdit(currDate)}>
                      <p>{num}</p>
                    </div>

                  ) : (

                    <div
                    key={num}
                    className="calendarCellPast">
                      <p>{num}</p>
                    </div>

                  )
                   
                ) : (

                  <div
                    key={num} 
                    className={ 
                      exists ? "calendarCellOccupied"
                      : "calendarCell"
                    }
                    onClick = {() => editingDate(currDate)}>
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
    </>
  );
}

export default Homescreen;