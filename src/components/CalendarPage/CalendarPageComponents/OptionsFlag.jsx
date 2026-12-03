import {useState} from "react";

import { buttonClickKey} from "../../../constants.js";
import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";

import EditingFlag from "./EditingFlag.jsx";
import TaskCreation from "./TaskCreation.jsx";
import EventsAndTasks from "./EventsAndTasks.jsx";

import useKeyboardShortcut from "../../../hooks/useKeyboardShortcut.js";

import "./OptionsFlag.css";


function OptionsFlag({currentDate, setCurrentDate, holiday, setHoliday}) {

    const [tab, setTab] = useState(0);
    const [newTask, setNewTask] = useState("Untitled");
    const [event, setEvent] = useState({});


    useKeyboardShortcut("Escape", () => {
    
        helpers_Player_UIIndicatorSounds(buttonClickKey);
        setCurrentDate(-1);
        setEvent({});
        setHoliday("");

    },
        ".close"
    );



    return (

        <div className="screenFloatingFlag">

            <div className="content">

                {tab === 0 ? (

                    <EventsAndTasks
                        currentDate={currentDate}
                        holiday={holiday}
                        setTab={setTab}
                        setEvent={setEvent}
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
                        currentDate={currentDate}
                    />

                )}

            </div>

            <div className="buttonrow">

                <button className="buttonActive close" onClick = {() => {
                    helpers_Player_UIIndicatorSounds(buttonClickKey);
                    setCurrentDate(-1);
                    setEvent({});
                    setHoliday("");
                }}>Close</button>

            </div>

        </div>

    );

}

export default OptionsFlag;