
import { usePeriodData } from "../../../providers/PeriodData/UsePeriodData.jsx";
import {useTask} from "../../../providers/Task/UseTask.jsx";
import { useEventInformer } from "../../../providers/EventInformer/UseEventInformer.jsx";
import { useTaskInformer } from "../../../providers/TaskInformer/UseTaskInformer.jsx";
import { useTime } from "../../../providers/Time/UseTime.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";
import { buttonClickKey, deleteEntryKey, selectKey } from "../../../constants.js";


function EventsAndTasks({currentDate, holiday, setTab, setEvent, setNewTask}) {

    const {PeriodData, setPeriodData} = usePeriodData();
    const {setEventInformer} = useEventInformer();
    const {TaskInformer, setTaskInformer} = useTaskInformer();
    const {Task, setTask} = useTask();
    const {Time, dayNow} = useTime();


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

        setEventInformer(prev => {

            const copy = [...prev];

            if (copy.includes(id)){

                return copy.filter(item => item !== id);

            } else {

                return copy;

            }
            
        });

    }


    const deleteTask = (id) => {

        helpers_Player_UIIndicatorSounds(deleteEntryKey);

        setTask(prev => {

            let copy = { ...prev };
            delete copy[id];
            return copy;

        });

        setTaskInformer(prev => {

            const copy = [...prev];

            if (copy.includes(id)){

                return copy.filter(item => item !== id);

            } else {

                return copy;

            }

        });

    }


    const handleCheckboxChange = (id) => {

        helpers_Player_UIIndicatorSounds(selectKey);

        const prevStatus = Task[id]["status"];

        setTask(prev => {
            let copy = { ...prev };

            copy[id] = {
                ...prev[id],
                status: !prevStatus
            };

            return copy;

        });

        setTaskInformer(prev => {

            const copy = [...prev];

            if (copy.includes(id)){

                return copy.filter(item => item !== id);

            } else if (prevStatus && Task[id]["remind"] && dayNow === Task[id]["date"]){

                return [...copy, id];

            } else {

                return copy;

            }

        });

    };




    return (
        
        <div className="outermostContainer">

            <h1>{thisDateString} {holiday !== "" ? `(${holiday})` : null} : </h1>

            <div className="row">

                <div className="eventClipboard">

                    {Object.keys(thisDateEvents).length === 0 ? (
                        
                        <div className="blankbox">
                            <h2>
                                Your events appear here.
                            </h2>
                        </div>
                    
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
                                        
                                            <button
                                                className= "deleteButton"
                                                onClick = {() => {

                                                    helpers_Player_UIIndicatorSounds(buttonClickKey);
                                                    
                                                    setEvent({"start": new Date(new Date(item["startDate"]).getFullYear(), new Date(item["startDate"]).getMonth(), new Date(item["startDate"]).getDate()).getTime(), 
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
                                                                        });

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

                    <button className="longButton" onClick = {() => {
                
                        helpers_Player_UIIndicatorSounds(buttonClickKey);
                        setEvent({"start": currentDate, "startTime": "00:00", "end": currentDate, "endTime": "23:59", "title": "Untitled", "id": -1, "remind": -1, "reminderTriggered": false, "details": ""})
                        setTab(1);
                    
                    }}>&#10010;</button>

                </div>

                <div className="taskClipboard">

                    {Object.keys(thisDateTasks).length === 0 ? (
                        
                        <div className="blankbox">
                            <h2>
                                Your tasks appear here.
                            </h2>
                        </div>
                    
                    ) : (

                        <div className="tasksList">

                            {Object.entries(thisDateTasks).map(([id, item], index) => {

                                return(

                                    <div key = {index} className="taskRow">

                                        <label className="task">
                                            <input type="checkbox" checked = {item["status"]} onChange={() => handleCheckboxChange(id)} />
                                            {item["title"]}
                                        </label>

                                        <div className="eventButtonRow">
                                            <button
                                                className= "deleteButton"
                                                onClick = {() => {

                                                    helpers_Player_UIIndicatorSounds(buttonClickKey);
                                                    
                                                    setNewTask({"date": item["date"],
                                                                "title": item["title"],
                                                                "remind": item["remind"],
                                                                "reminderTriggered": item["reminderTriggered"],
                                                                "status": item["status"],
                                                                "id": id
                                                    });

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

                    <button className="longButton" onClick = {() => {
                        
                        helpers_Player_UIIndicatorSounds(buttonClickKey);
                        setNewTask({"date": currentDate,
                                    "title": "Untitled",
                                    "remind": false,
                                    "reminderTriggered": false,
                                    "status": false,
                                    "id": -1
                        });
                        setTab(2);
                    
                    }}>
                        &#10010;
                    </button>

                </div>

            </div>

        </div>

    );
}

export default EventsAndTasks;
