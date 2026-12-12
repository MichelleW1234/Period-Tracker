import {useState} from "react";

import Homescreen from "./CalendarPage/Homescreen.jsx";
import Timerscreen from "./TimerPage/Timerscreen.jsx";
import StickyNotes from "./StickyNotesPage/StickyNotes.jsx";

import { useEventInformer } from "../providers/EventInformer/UseEventInformer.jsx";
import { useTaskInformer } from "../providers/TaskInformer/UseTaskInformer.jsx";
import { useTimerInformer } from "../providers/TimerInformer/UseTimerInformer.jsx";

import { helpers_Player_UIIndicatorSounds } from "../helpers/helpers.js";
import { buttonClickKey, deleteEntryKey } from "../constants.js";

import clock from "../../assets/images/clock.png";
import calendar from "../../assets/images/calendar.png";
import clipboard from "../../assets/images/clipboard.png";

import "./UniversalPage.css";


function UniversalPage() {

    const {EventInformer, setEventInformer} = useEventInformer();
    const {TaskInformer, setTaskInformer} = useTaskInformer();
    const {TimerInformer, setTimerInformer} = useTimerInformer();

    const [currentTab, setCurrentTab] = useState(0);

    
    return (

        <>

            <div className="screen">

                <div className = "NavBarContainer">

                    <button className={currentTab === 0 ? "buttonChosen" : "buttonActive"} onClick={() => {
                        
                        helpers_Player_UIIndicatorSounds(buttonClickKey);
                        setCurrentTab(0);
                        
                    }}> Calendar 
                    </button>
                    <button className={currentTab === 1 ? "buttonChosen" : "buttonActive"} onClick={() => {
                        
                        helpers_Player_UIIndicatorSounds(buttonClickKey);
                        setCurrentTab(1);
                        
                    }}> Workspace </button>
                    <button className={currentTab === 2 ? "buttonChosen" : "buttonActive"} onClick={() => {
                        
                        helpers_Player_UIIndicatorSounds(buttonClickKey);
                        setCurrentTab(2);
                        
                    }}> Timekeepers
                    </button>

                </div>

                {currentTab === 0 ? (

                    <Homescreen/>

                ) : currentTab === 1 ? (

                    <StickyNotes/>

                ) : (

                    <Timerscreen/>

                )}

            </div>

            {EventInformer.length > 0 ? (

                <div className="eventList">

                    {EventInformer.slice().reverse().map((event, index) => (

                        <div key = {event["id"]} className="navigationalElement notificationCard">

                            <img src ={calendar}/>
                            <div className="notificationHeader">
                                <h1> {event["title"]}</h1>
                                
                                <h2> 
                                    Start: {new Date(event["start"]).toLocaleString("en-US", {
                                                                month: "long",
                                                                day: "numeric",
                                                                year: "numeric",
                                                                hour: "numeric",
                                                                minute: "2-digit"
                                                            })}
                                </h2>
                                
                                <h2> Details: {event["details"]} </h2>
                            </div>

                            <button className="deleteButton" onClick={() => {

                                helpers_Player_UIIndicatorSounds(deleteEntryKey);

                                setEventInformer(prev => {
                                    let copy = [...prev];
                                    copy.splice(index, 1);
                                    return copy;
                                });
                                
                            }}> X </button>

                        </div>
                            
                    ))}

                </div>

            ) : (

                null

            )}


            {TaskInformer.length > 0 ? (

                <div className="taskList">

                    {TaskInformer.slice().reverse().map((task, index) => (

                        /*TODO: why are edited ones just replacing the ones that already exist in the list instead of adding new ones*/
                        <div key = {task["id"]} className="navigationalElement notificationCard">

                            <img src ={clipboard}/>
                            <div className="notificationHeader">
                                <h1> {task["title"]}</h1>
                                <h2> Due Date: {new Date(task["date"]).toLocaleString("en-US", {
                                                    month: "long",
                                                    day: "numeric",
                                                    year: "numeric"
                                                })}</h2>
                            </div>

                            <button className="deleteButton" onClick = {() => {
                        
                                helpers_Player_UIIndicatorSounds(deleteEntryKey);
                                
                                setTaskInformer(prev => {
                                    let copy = [...prev];
                                    copy.splice(index, 1);
                                    return copy;

                                });
                                
                            }}> X </button>

                        </div>

                    ))}

                </div>

            ) : (

                null

            )}

            {TimerInformer.length > 0 ? (

                <div className="timerList">

                    {TimerInformer.slice().reverse().map((timer, index) => (

                        /*TODO: why are repeated ones just replacing the ones that already exist in the list instead of adding new ones*/
                        <div key = {timer["id"]} className="navigationalElement notificationCard">

                            <img src ={clock}/>
                            <div className="notificationHeader">
                                <h1>Timer Completed</h1>
                                <h2>Duration Set: {new Date(timer["timerAmount"]).toISOString().slice(11, 19)}</h2>
                            </div>
                        
                            <button className = "deleteButton" onClick = {() => {
                        
                                helpers_Player_UIIndicatorSounds(deleteEntryKey);

                                setTimerInformer(prev => {

                                    let copy = [...prev];
                                    copy.splice(index, 1);
                                    return copy;

                                });

                            }}>X</button>

                        </div>

                    ))}

                </div>
                
            ) : (

                null

            )}

        </>
    );
};

export default UniversalPage;