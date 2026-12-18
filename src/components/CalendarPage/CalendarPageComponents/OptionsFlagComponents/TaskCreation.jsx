import { useState, useRef } from "react";

import { helpers_Player_UIIndicatorSounds } from "../../../../helpers/helpers.js";
import { confirmedCreationKey, selectKey, cancelKey } from "../../../../constants.js";

import {useTask} from "../../../../providers/Task/UseTask.jsx";
import { useTime } from "../../../../providers/Time/UseTime.jsx";

import "./TaskCreation.css";



function TaskCreation({ currentDate, taskId, setTaskId, setTab}) {

    const {Task, setTask} = useTask();
    const {dayNow} = useTime();

    const [newTask, setNewTask] = useState(taskId in Task 
                                        ? {"date": Task[taskId]["date"],
                                            "title": Task[taskId]["title"],
                                            "remind": Task[taskId]["remind"],
                                            "reminderTriggered": Task[taskId]["reminderTriggered"],
                                            "status": Task[taskId]["status"]
                                            }
                                        : {"date": currentDate,
                                            "title": "Untitled",
                                            "remind": false,
                                            "reminderTriggered": false,
                                            "status": false,
                                            }
                                    );


    const oldTask = useRef(newTask);
    const areEqual = (obj1, obj2) => {
    
        return Object.keys(obj1).length === Object.keys(obj2).length
            && Object.keys(obj1).every(key => obj1[key] === obj2[key]);
    
    };
    const isUnchanged = taskId in Task ? areEqual(oldTask.current, newTask) : false;




    const addTask = () => {

        helpers_Player_UIIndicatorSounds(confirmedCreationKey);

        setTask(prev => ({
            ...prev,
            [taskId]: {
                "date": newTask["date"],
                "title": newTask["title"],
                "remind": newTask["remind"],
                "reminderTriggered": newTask["date"] >= dayNow ? false : newTask["reminderTriggered"],
                "status": newTask["status"]
            }
        }));

        setTaskId(-1);

    }



    return (

        <div className="taskBox">

            <div className="taskSection">
                <h1>Task: </h1>
                <textarea 
                    type="text"
                    value={newTask.title}
                    onChange={(e) => {

                        helpers_Player_UIIndicatorSounds(selectKey);
                        setNewTask({...newTask, "title": e.target.value.trim()});

                    }}
                    onBlur = {(e) => 
                        setNewTask({...newTask, "title": e.target.value.trim() === "" ? "Untitled" : e.target.value.trim()}
                    )}
                    placeholder="Untitled"
                />
            </div>

            <div className="taskSection">
                <h1>Set a Reminder: </h1>
                <label className = "taskReminder">
                    <input 
                        type="checkbox" 
                        checked = {newTask["remind"]} 
                        onChange={() => {

                            helpers_Player_UIIndicatorSounds(selectKey);
                            setNewTask({...newTask, "remind": !newTask["remind"]})
                        
                        }} 
                        disabled={newTask["date"] < dayNow}
                    />
                    Remind me on the day of the task
                </label>
            </div>

            <div className="buttonrow">
                <button className="buttonActive" onClick = {() => {

                    helpers_Player_UIIndicatorSounds(cancelKey);
                    setTaskId(-1);
                    setTab(0);

                }}>Back</button>

                {isUnchanged ? (

                    <button className="buttonInactive">Save</button>

                ) : (

                    <button className="buttonActive" onClick = {() => {
                    
                        addTask();
                        setTab(0);
                        
                    }}>Save</button>

                )}
    
            </div>
        
        </div>
    );
}

export default TaskCreation;