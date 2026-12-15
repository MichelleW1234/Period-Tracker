import {useState} from "react";

import { buttonClickKey, cancelKey} from "../../../constants.js";
import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";

import EditingFlag from "./EditingFlag.jsx";
import TaskCreation from "./TaskCreation.jsx";
import EventsAndTasks from "./EventsAndTasks.jsx";

import "./OptionsFlag.css";


function OptionsFlag({currentDate, setCurrentDate, holiday, setHoliday}) {

    const [tab, setTab] = useState(0);
    const [newTask, setNewTask] = useState({});
    const [event, setEvent] = useState({});




    return (

        <div className="screenFloatingFlag">

            <div className="content">

                {tab === 0 ? (

                    <EventsAndTasks
                        currentDate={currentDate}
                        holiday={holiday}
                        setTab={setTab}
                        setEvent={setEvent}
                        setNewTask = {setNewTask}
                    />

                ) : tab === 1 ? (

                    <EditingFlag
                        event={event}
                        setEvent={setEvent}
                        setTab={setTab}
                    />
                            
                ) : (

                    <TaskCreation
                        newTask={newTask}
                        setNewTask={setNewTask}
                        setTab={setTab}
                    />

                )}

            </div>

            <div className="buttonrow">

                <button className="longButton" onClick = {() => {
                    helpers_Player_UIIndicatorSounds(cancelKey);
                    setCurrentDate(-1);
                    setEvent({});
                    setHoliday("");
                }}>Close</button>

            </div>

        </div>

    );

}

export default OptionsFlag;