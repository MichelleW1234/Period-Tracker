import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";
import { confirmedCreationKey, buttonClickKey, selectKey } from "../../../constants.js";

import {useTask} from "../../../providers/Task/UseTask.jsx";
import { useTime } from "../../../providers/Time/UseTime.jsx";
import { useTaskInformer } from "../../../providers/TaskInformer/UseTaskInformer.jsx";



function TaskCreation({ newTask, setNewTask, setTab}) {

    const {Task, setTask} = useTask();
    const {TaskInformer, setTaskInformer} = useTaskInformer();
    const {dayNow} = useTime();


    const addTask = () => {

        helpers_Player_UIIndicatorSounds(confirmedCreationKey);

        const newTaskId = newTask["id"] === -1 ? crypto.randomUUID() : newTask["id"];

        setTask(prev => ({
            ...prev,
            [newTaskId]: {
                "date": newTask["date"],
                "title": newTask["title"] !== "" ? newTask["title"] : "Untitled",
                "remind": newTask["remind"],
                "reminderTriggered": newTask["date"] > dayNow ? false : newTask["remind"],
                "status": newTask["status"]
            }
        }));

        setTaskInformer(prev => {

            const copy = [...prev];

            if (copy.includes(newTaskId) && (newTask["date"] > dayNow)){

                return copy.filter(item => item !== newTaskId);

            } else if (!copy.includes(newTaskId) && (newTask["date"] === dayNow)){

                return [...copy, newTaskId];

            } else {

                return copy;

            }

        });

        setNewTask({});

    }



    return (

        <div className="taskBox">

            <h2>Add New Task: </h2>

            <textarea 
                type="text"
                value={newTask.title}
                onChange={(e) => {

                    helpers_Player_UIIndicatorSounds(selectKey);

                    setNewTask({...newTask, "title": e.target.value});

                }}
                placeholder="Untitled"
            />

            <label>
                <input 
                    type="checkbox" 
                    checked = {newTask["remind"]} 
                    onChange={() => setNewTask({...newTask, "remind": !newTask["remind"]})} 
                    disabled={newTask["date"] < dayNow}
                />
                Remind me on the day
            </label>

            <div className="buttonrow">
                <button className="buttonActive" onClick = {() => {

                    helpers_Player_UIIndicatorSounds(buttonClickKey);
                    setNewTask({});
                    setTab(0);

                }}>Cancel</button>

                <button className="buttonActive" onClick = {() => {
                    
                    addTask();
                    setTab(0);
                    
                }}>Confirm and Save Task</button>
            </div>
        
        </div>
    );
}

export default TaskCreation;