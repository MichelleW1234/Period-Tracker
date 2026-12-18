import {useState} from "react";

import { usePeriodData } from "../../../providers/PeriodData/UsePeriodData.jsx";
import { useTask } from "../../../providers/Task/UseTask.jsx";
import { useTime } from "../../../providers/Time/UseTime.jsx";

import { buttonClickKey, cancelKey, deleteEntryKey, selectKey} from "../../../constants.js";
import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";

import EditingFlag from "./OptionsFlagComponents/EditingFlag.jsx";
import TaskCreation from "./OptionsFlagComponents/TaskCreation.jsx";

import calendar from "../../../../assets/images/calendar.png";
import clipboard from "../../../../assets/images/clipboard.png";

import "./OptionsFlag.css";


function OptionsFlag({currentDate, setCurrentDate, holiday, setHoliday}) {

    const {PeriodData, setPeriodData} = usePeriodData();
    const {Task, setTask} = useTask();
    const {Time} = useTime();

    const [tab, setTab] = useState(0);
    const [eventId, setEventId] = useState(-1);
    const [taskId, setTaskId] = useState(-1);



    const thisDateEvents = Object.fromEntries(
        Object.entries(PeriodData).filter(([, event]) =>
            currentDate <= new Date(new Date(event["endDate"]).getFullYear(), new Date(event["endDate"]).getMonth(), new Date(event["endDate"]).getDate()).getTime() &&
            currentDate >= new Date(new Date(event["startDate"]).getFullYear(), new Date(event["startDate"]).getMonth(), new Date(event["startDate"]).getDate()).getTime()
        )
    );

    const thisDateTasks = Object.fromEntries(
        Object.entries(Task).filter(([, task]) =>
            currentDate === new Date(new Date(task["date"]).getFullYear(), new Date(task["date"]).getMonth(), new Date(task["date"]).getDate()).getTime()
        )
    );

    const thisDateString = new Date(currentDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

    


    
    const deleteEvent = (id) => {

        helpers_Player_UIIndicatorSounds(deleteEntryKey);

        setPeriodData(prev => {

            let copy = { ...prev };
            delete copy[id];
            return copy;

        });

    }


    const deleteTask = (id) => {

        helpers_Player_UIIndicatorSounds(deleteEntryKey);

        setTask(prev => {

            let copy = { ...prev };
            delete copy[id];
            return copy;

        });

    }


    const handleCheckboxChange = (id) => {

        helpers_Player_UIIndicatorSounds(selectKey);

        setTask(prev => {
            let copy = { ...prev };

            copy[id] = {
                ...prev[id],
                status: !Task[id]["status"]
            };

            return copy;

        });

    };



    return (

        <div className="screenFloatingFlag">

            <div className="content">

                {tab === 0 ? (

                    <div className="outermostContainer">
                    
                        <h1>{thisDateString} {holiday !== "" ? `(${holiday})` : null} : </h1>
            
                        <div className="row">
            
                            <div className="eventClipboard">
            
                                {Object.keys(thisDateEvents).length === 0 ? (
            
                                    <div className="blankbox">
                                        <img src={calendar}/>
                                        <h2>
                                            Your events appear here.
                                        </h2>
                                    </div>
                                
                                ) : (
            
                                    <div className="eventsList">
            
                                        {Object.entries(thisDateEvents).sort((a, b) => new Date(a[1]["startDate"]) - new Date(b[1]["startDate"])).map(([id, item]) => {
            
                                            return (
            
                                                <div key = {id} className="event">
            
                                                    <div className="eventDescription">
            
                                                        <h2>{item["title"]}</h2>
            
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
            
            
                                                            <div className = "optionsflag_ProgressBar_ComponentContainer-Template--Progressionbar">
            
                                                                {Array.from({ length: 100 }, (_, i) => i + 1).map(num => {
            
                                                                    const notStarted = item["startDate"] > Time;
            
                                                                    return(
            
                                                                        notStarted ? (
            
                                                                            <div key = {num} className="optionsflag_ProgressBar_ComponentContainer-Template--ProgressionbarCell optionsflag_ProgressBar_ComponentContainer-Template--ProgressionbarCell--NotStarted"></div>
            
                                                                        ) : (
            
                                                                            num <= Math.min(100, Math.max(0, Math.floor(((Time - item["startDate"]) / (item["endDate"] - item["startDate"])) * 100))) ? (
            
                                                                                <div key = {num} className="optionsflag_ProgressBar_ComponentContainer-Template--ProgressionbarCell optionsflag_ProgressBar_ComponentContainer-Template--ProgressionbarCell--done"></div>
            
                                                                            ) : (
            
                                                                                <div key = {num} className="optionsflag_ProgressBar_ComponentContainer-Template--ProgressionbarCell"></div>
            
                                                                            )
            
                                                                        )
            
                                                                    )
                                                            
                                                                })}
            
                                                            </div>
            
                                                        </div>
            
                                                        <h3>Additional Notes: {item["details"]}</h3>
            
                                                    </div>
                                                    
                                                    <div className="eventButtonRow">
                                                    
                                                        <button
                                                            className= "deleteButton"
                                                            onClick = {() => {
            
                                                                helpers_Player_UIIndicatorSounds(buttonClickKey);
                                                                setEventId(id);
                                                                setTab(1);
                                                                                
                                                            }}
                                                        >
                                                            &#9776;
                                                        </button>  
                                                        <button className="deleteButton" onClick = {() => {
            
                                                            helpers_Player_UIIndicatorSounds(deleteEntryKey); 
                                                            deleteEvent(id);
                                                        
                                                        }}>&times;</button>
            
                                                    </div>
            
                                                </div>
            
                                            )
            
                                        })}
            
                                    </div>
            
                                )}
            
                                <button className="addCalendarItemButton" onClick = {() => {
                                
                                    helpers_Player_UIIndicatorSounds(buttonClickKey);
                                    setEventId(crypto.randomUUID());
                                    setTab(1);
                                
                                }}>
                                    <img src={calendar}/>
                                    <h1>+</h1>
                                </button>
            
                            </div>
            
                            <div className="taskClipboard">
            
                                {Object.keys(thisDateTasks).length === 0 ? (
            
                                    <div className="blankbox">
                                        <img src={clipboard}/>
                                        <h2>
                                            Your tasks appear here.
                                        </h2>
                                    </div>
                                
                                ) : (
            
                                    <div className="tasksList">
            
                                        {Object.entries(thisDateTasks).slice().reverse().map(([id, item]) => {
            
                                            return(
            
                                                <div key = {id} className="taskRow">
            
                                                    <label className="task">
                                                        <input 
                                                            type="checkbox" 
                                                            checked = {item["status"]} 
                                                            onChange={() => handleCheckboxChange(id)} 
                                                        />
                                                        {item["title"]}
                                                    </label>
            
                                                    <div className="eventButtonRow">
                                                        <button
                                                            className= "deleteButton"
                                                            onClick = {() => {
            
                                                                helpers_Player_UIIndicatorSounds(buttonClickKey);
                                                                setTaskId(id);
                                                                setTab(2);
                                                                                
                                                            }}
                                                        >
                                                            &#9776;
                                                        </button>  
                                                        <button className="deleteButton" onClick = {() => deleteTask(id)}>&times;</button>
                                                    </div>
            
                                                </div>
            
                                            )
            
                                        })}
            
                                    </div>
                                
                                )}
            
                                <button className="addCalendarItemButton" onClick = {() => {
                                    
                                    helpers_Player_UIIndicatorSounds(buttonClickKey);
                                    setTaskId(crypto.randomUUID());
                                    setTab(2);
                                
                                }}>
                                    <img src={clipboard}/>
                                    <h2>
                                        +
                                    </h2>
                                </button>
            
                            </div>
            
                        </div>
            
                    </div>

                ) : tab === 1 ? (

                    <EditingFlag
                        currentDate={currentDate}
                        eventId={eventId}
                        setEventId={setEventId}
                        setTab={setTab}
                    />
                            
                ) : (

                    <TaskCreation
                        currentDate={currentDate}
                        taskId={taskId}
                        setTaskId={setTaskId}
                        setTab={setTab}
                    />

                )}

            </div>

            <div className="buttonrow">

                <button className="longButton" onClick = {() => {
                    helpers_Player_UIIndicatorSounds(cancelKey);
                    setCurrentDate(-1);
                    setHoliday("");
                }}>Close</button>

            </div>

        </div>

    );

}

export default OptionsFlag;