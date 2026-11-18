import { Link } from "react-router-dom";
import {useState} from "react";

import { usePeriodData } from "../providers/UsePeriodData.jsx";
import { useCurrentEvent } from "../providers/UseCurrentEvent.jsx";
import { useCurrentDate } from "../providers/UseCurrentDate.jsx";
import {useTask} from "../providers/UseTask.jsx";

import "./OptionsFlag.css";
import { useEventInformer } from "../providers/UseEventInformer.jsx";
import { useTime } from "../providers/UseTime.jsx";

function OptionsFlag({holiday, setHoliday}) {

    const {PeriodData, setPeriodData} = usePeriodData();
    const {setCurrentEvent} = useCurrentEvent();
    const {CurrentDate, setCurrentDate} = useCurrentDate();
    const {setEventInformer} = useEventInformer();
    const {Task, setTask} = useTask();
    const {Time} = useTime();

    const [eventsOrTasks, setEventsOrTasks] = useState(false);
    const [newTask, setNewTask] = useState("");


    const thisDateEvents = Object.fromEntries(
        Object.entries(PeriodData).filter(([, event]) =>
            CurrentDate <= new Date(new Date(event["endDate"]).getFullYear(), new Date(event["endDate"]).getMonth(), new Date(event["endDate"]).getDate()).getTime() &&
            CurrentDate >= new Date(new Date(event["startDate"]).getFullYear(), new Date(event["startDate"]).getMonth(), new Date(event["startDate"]).getDate()).getTime()
        )
    );

    const thisDateTasks = Object.fromEntries(
        Object.entries(Task).filter(([, task]) =>
            CurrentDate === new Date(new Date(task["date"]).getFullYear(), new Date(task["date"]).getMonth(), new Date(task["date"]).getDate()).getTime()
        )
    );

    const thisDateString = new Date(CurrentDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });



    const deleteEvent = (id) => {

        setPeriodData(prev => {

            let copy = { ...prev };
            delete copy[id];
            return copy;

        });

        setEventInformer(prev => 
            prev.filter(item => item["id"] !== id)
        );

    }


    const deleteTask = (id) => {

        setTask(prev => {

            let copy = { ...prev };
            delete copy[id];
            return copy;

        });

    }

    const addTask = () => {

        setTask(prev => ({
            ...prev,
            [crypto.randomUUID()]: {
                "date": CurrentDate,
                "title": newTask
            }
        }));

        setNewTask("");

    }

  return (

    <div className="screenFloatingFlag">

                <div className="buttonrow">
                    <button className={!eventsOrTasks ? "buttonInactive" : "buttonActive"} onClick = {() => setEventsOrTasks(false)}>  Events </button>
                    <button className={eventsOrTasks ? "buttonInactive" : "buttonActive"} onClick = {() => setEventsOrTasks(true)}> Tasks </button>
                </div>

                <div className="eventClipboard">

                    <h1>{thisDateString} {holiday !== "" ? `(${holiday})` : null} : </h1>

                    {!eventsOrTasks ? (

                        <>

                            {Object.keys(thisDateEvents).length === 0 ? (
                                
                                null
                            
                            ) : (

                                <div className="eventsList">

                                    {Object.entries(thisDateEvents).map(([id, item], index) => {

                                        return (

                                            <div key = {index} className="event">

                                                <div className="eventDescription">
                                                    {item["title"].length >= 75 ? (
                        
                                                        <h2>{item["title"].slice(0, 75) + "..."}</h2>
                                                    
                                                    ) : (

                                                        <h2>{item["title"]}</h2>

                                                    )}

                                                    <div className="progressContainer"> 

                                                        <div className="progressDates">
                                                            <div className = "progressStart">
                                                                <h3>
                                                                    {new Date(item["startDate"]).toLocaleString("en-US", {
                                                                        month: "long",
                                                                        day: "numeric",
                                                                        year: "numeric"
                                                                    })}
                                                                </h3>
                                                                <h3>
                                                                    {new Date(item["startDate"]).toLocaleString("en-US", {
                                                                        hour: "numeric",
                                                                        minute: "2-digit"
                                                                    })}
                                                                </h3>
                                                            </div>

                                                            <div className = "progressEnd">
                                                                <h3>
                                                                    {new Date(item["endDate"]).toLocaleString("en-US", {
                                                                        month: "long",
                                                                        day: "numeric",
                                                                        year: "numeric"
                                                                    })}
                                                                </h3>
                                                                <h3>
                                                                    {new Date(item["endDate"]).toLocaleString("en-US", {
                                                                        hour: "numeric",
                                                                        minute: "2-digit"
                                                                    })}
                                                                </h3>
                                                            </div>

                                                        </div>


                                                        <div className = "ProgressBar_ComponentContainer-Template--Progressionbar">

                                                            {Array.from({ length: 100 }, (_, i) => i + 1).map(num => {

                                                                const notStarted = item["startDate"] > Time;

                                                                return(

                                                                    notStarted ? (

                                                                        <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--NotStarted"></div>

                                                                    ) : (

                                                                        num <= Math.min(100, Math.max(0, Math.floor(((Time - item["startDate"]) / (item["endDate"] - item["startDate"])) * 100))) ? (

                                                                            <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--Done"></div>

                                                                        ) : (

                                                                            <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--NotStarted"></div>

                                                                        )

                                                                    )

                                                                )
                                                        
                                                            })}

                                                        </div>

                                                    </div>

                                                    <h3>Additional Notes: {item["details"]}</h3>

                                                </div>
                                                
                                                <div className="eventButtonRow">
                                                
                                                    <Link
                                                        className= "deleteButton"
                                                        to = "/event" 
                                                        onClick = {() => setCurrentEvent({"start": CurrentDate, 
                                                                                            "startTime": new Date(item["startDate"]).toLocaleTimeString("en-US", {
                                                                                                hour: "2-digit",
                                                                                                minute: "2-digit",
                                                                                                hour12: false
                                                                                                }), 
                                                                                            "end": new Date(new Date(item["endDate"]).getFullYear(), new Date(item["endDate"]).getMonth(), new Date(item["endDate"]).getDate()).getTime(), 
                                                                                            "endTime": new Date(item["endDate"]).toLocaleTimeString("en-US", {
                                                                                                hour: "2-digit",
                                                                                                minute: "2-digit",
                                                                                                hour12: false
                                                                                                }), 
                                                                                            "title": item["title"],
                                                                                            "id": id,
                                                                                            "remind": item["remind"],
                                                                                            "reminderTriggered": item["reminderTriggered"],
                                                                                            "details": ""
                                                                                })}
                                                    >
                                                        &#9776;
                                                    </Link>  
                                                    <button className="deleteButton" onClick = {() => deleteEvent(id)}>&times;</button>

                                                </div>

                                            </div>

                                        )

                                    })}

                                </div>

                            )}
                            
                            <Link to = "/event" className="longButton" onClick = {() => setCurrentEvent({"start": CurrentDate, "startTime": "00:00", "end": CurrentDate, "endTime": "23:59", "title": "Untitled", "id": -1, "remind": -1, "reminderTriggered": false, "details": ""})}>&#10010;</Link>

                        </>

                    ) : ( 

                        <>

                            {Object.keys(thisDateTasks).length === 0 ? (
                                
                                null
                            
                            ) : (

                                <div className="eventsList">

                                    {Object.entries(thisDateTasks).map(([id, item], index) => {

                                        return(

                                            <div key = {index} className="buttonrow">

                                                <label className="task">
                                                    <input type="checkbox" />
                                                    {item["title"]}
                                                </label>

                                                <button className="deleteButton" onClick = {() => deleteTask(id)}>&times;</button>

                                            </div>

                                        )

                                    })}

                                </div>
                            
                            )}

                            <div className="taskBox">
                                <h2>Add New Task: </h2>

                                <textarea 
                                    type="text"
                                    value={newTask}
                                    onChange={(e) => {setNewTask(e.target.value)}}
                                    placeholder="..."
                                />

                                <button className="longButton" onClick = {() => addTask()}>&#10010;</button>
                            </div>

                        </>

                    )}

                </div>



        <div className="buttonrow">

            <button className="buttonActive" onClick = {() => {
                setCurrentDate(-1);
                setHoliday("");
            }}>Close</button>

        </div>


    </div>

  );

}

export default OptionsFlag;