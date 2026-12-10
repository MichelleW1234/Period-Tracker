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
                        
                    }}> Post-It Notes </button>
                    <button className={currentTab === 2 ? "buttonChosen" : "buttonActive"} onClick={() => {
                        
                        helpers_Player_UIIndicatorSounds(buttonClickKey);
                        setCurrentTab(2);
                        
                    }}> Timers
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
                                <h1> {event["title"].length > 50 ? event["title"].slice(0, 50) + "..." : event["title"]}</h1>
                                
                                {event["reminder"] === 0 ? (
                                
                                    <h2> Reminder Scheduled: right now</h2>

                                ) : event["reminder"] === 1800000 ? (

                                    <h2> Reminder Scheduled: in 30 minutes</h2>
                                
                                ) : event["reminder"] === 3600000 ? (

                                    <h2> Reminder Scheduled: in 1 hour</h2>

                                ) : (

                                    <h2> Reminder Scheduled: in 1 day</h2>

                                )}
                                
                                <h2> 
                                Starts: {new Date(event["start"]).toLocaleString("en-US", {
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

                        <div key = {task["id"]} className="navigationalElement notificationCard">

                            <img src ={clipboard}/>
                            <div className="notificationHeader">
                                <h1> {task["title"].length > 50 ? task["title"].slice(0, 50) + "..." : task["title"]}</h1>
                                <h2> Task for: {new Date(task["date"]).toLocaleString("en-US", {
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

                        <div key = {timer["id"]} className="navigationalElement notificationCard">

                            <img src ={clock}/>
                            <div className="notificationHeader">
                                <h1>Time is up!!!</h1>
                                <h2>Timer Set For: {new Date(timer["timerAmount"]).toISOString().slice(11, 19)}</h2>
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