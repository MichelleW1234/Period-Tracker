import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";
import { confirmedCreationKey, buttonClickKey } from "../../../constants.js";

import {useTask} from "../../../providers/Task/UseTask.jsx";
import {useTaskInformer} from "../../../providers/TaskInformer/UseTaskInformer.jsx";


function TaskCreation({ newTask, setNewTask, setTab, currentDate}) {

    const {Task, setTask} = useTask();
    const {TaskInformer, setTaskInformer} = useTaskInformer();


    const addTask = () => {

        helpers_Player_UIIndicatorSounds(confirmedCreationKey);

        setTask(prev => ({
            ...prev,
            [crypto.randomUUID()]: {
                "date": currentDate,
                "title": newTask,
                "status": false
            }
        }));

        setTaskInformer(prev => ({
            ...prev,
            ["cleared"]: false
        }));

        setNewTask("Untitled");

    }



    return (

        <div className="taskBox">

            <h2>Add New Task: </h2>

            <textarea 
                type="text"
                value={newTask}
                onChange={(e) => {setNewTask(e.target.value)}}
                placeholder="Untitled"
            />

            <div className="buttonrow">
                <button className="buttonActive" onClick = {() => {

                    helpers_Player_UIIndicatorSounds(buttonClickKey);
                    setNewTask("Untitled");
                    setTab(0);

                }}>Cancel</button>

                <button className="buttonActive" onClick = {() => {
                    
                    addTask();
                    setNewTask("Untitled");
                    setTab(0);
                    
                }}>Confirm and Save Task</button>
            </div>
        
        </div>
    );
}

export default TaskCreation;