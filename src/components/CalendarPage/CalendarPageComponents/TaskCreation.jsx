import { useRef } from "react";

import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";
import { confirmedCreationKey, buttonClickKey, selectKey, cancelKey } from "../../../constants.js";

import {useTask} from "../../../providers/Task/UseTask.jsx";
import { useTime } from "../../../providers/Time/UseTime.jsx";

import "./TaskCreation.css";



function TaskCreation({ newTask, setNewTask, setTab}) {

    const {Task, setTask} = useTask();
    const {dayNow} = useTime();

    const oldTask = useRef(newTask);
    const areEqual = (obj1, obj2) => {
    
        return Object.keys(obj1).length === Object.keys(obj2).length
            && Object.keys(obj1).every(key => obj1[key] === obj2[key]);
    
    };
    const isUnchanged = areEqual(oldTask.current, newTask);




    const addTask = () => {

        helpers_Player_UIIndicatorSounds(confirmedCreationKey);

        const newTaskId = newTask["id"] === -1 ? crypto.randomUUID() : newTask["id"];

        setTask(prev => ({
            ...prev,
            [newTaskId]: {
                "date": newTask["date"],
                "title": newTask["title"] !== "" ? newTask["title"] : "Untitled",
                "remind": newTask["remind"],
                "reminderTriggered": newTask["date"] >= dayNow ? false : newTask["reminderTriggered"],
                "status": newTask["status"]
            }
        }));

        setNewTask({});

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

                        setNewTask({...newTask, "title": e.target.value});

                    }}
                    placeholder="Untitled"
                />
            </div>

            <div className="taskSection">
                <h1>Set a Reminder: </h1>
                <label className = "taskReminder">
                    <input 
                        type="checkbox" 
                        checked = {newTask["remind"]} 
                        onChange={() => setNewTask({...newTask, "remind": !newTask["remind"]})} 
                        disabled={newTask["date"] < dayNow}
                    />
                    Remind me on the day of the task
                </label>
            </div>

            <div className="buttonrow">
                <button className="buttonActive" onClick = {() => {

                    helpers_Player_UIIndicatorSounds(cancelKey);
                    setNewTask({});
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