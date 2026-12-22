import {useState, useEffect} from "react";

import Homescreen from "./CalendarPage/Homescreen.jsx";
import Timerscreen from "./TimerPage/Timerscreen.jsx";
import StickyNotes from "./StickyNotesPage/StickyNotes.jsx";

import { useEventInformer } from "../providers/EventInformer/UseEventInformer.jsx";
import { useTaskInformer } from "../providers/TaskInformer/UseTaskInformer.jsx";
import { useTimerInformer } from "../providers/TimerInformer/UseTimerInformer.jsx";
import { useTime } from "../providers/Time/UseTime.jsx";
import {useHolidays} from "../providers/Holidays/UseHolidays.jsx";


import { helpers_Player_UIIndicatorSounds } from "../helpers/helpers.js";
import { buttonClickKey, deleteEntryKey} from "../constants.js";

import clock from "../../assets/images/clock.png";
import calendar from "../../assets/images/calendar.png";
import clipboard from "../../assets/images/clipboard.png";

import pumpkin from "../../assets/images/SpecialDayDesigns/pumpkin.png";
import fireworks from "../../assets/images/SpecialDayDesigns/fireworks.png";
import newyears from "../../assets/images/SpecialDayDesigns/newyears.png";
import snowman from "../../assets/images/SpecialDayDesigns/snowman.png";

import "./UniversalPage.css";


function UniversalPage() {

    const {dayNow} = useTime();
    const {EventInformer, setEventInformer} = useEventInformer();
    const {TaskInformer, setTaskInformer} = useTaskInformer();
    const {TimerInformer, setTimerInformer} = useTimerInformer();
    const {Holidays} = useHolidays();

    const [currentTab, setCurrentTab] = useState(0);

    const holidayToday = Object.entries(Holidays).filter(([key, value]) => value === dayNow).map(([key, value]) => key);

    const specialHolidays = {

        "Halloween": pumpkin,
        "New Year's Eve": newyears,
        "New Year's Day": newyears,
        "Christmas Eve": snowman,
        "Christmas Day": snowman,
        "Independence Day": fireworks,
        "Valentine's Day": fireworks,
        "St. Patrick's Day": fireworks,
        "Easter Sunday": fireworks,
        "Cinco de Mayo": fireworks,
        "Mother's Day": fireworks,
        "Memorial Day": fireworks,
        "Thanksgiving": fireworks,
        "Kwanzaa": fireworks,

    }

    
    return (

        <>

            <div className="screen">

                <div className = "NavBarContainer">

                    <button className={currentTab === 0 ? "buttonChosen Calendar" : "buttonActive Calendar"} onClick={() => {
                        
                        helpers_Player_UIIndicatorSounds(buttonClickKey);
                        setCurrentTab(0);
                        
                    }}> Calendar 
                    </button>
                    <button className={currentTab === 1 ? "buttonChosen Workspace" : "buttonActive Workspace"} onClick={() => {
                        
                        helpers_Player_UIIndicatorSounds(buttonClickKey);
                        setCurrentTab(1);
                        
                    }}> Workspace
                    </button>
                    <button className={currentTab === 2 ? "buttonChosen Timekeepers" : "buttonActive Timekeepers"} onClick={() => {
                        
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

                {holidayToday !== "" ? (

                    <>
                        <img className = "specialDayImageOne" src = {specialHolidays[holidayToday]}/>
                        <img className = "specialDayImageTwo" src = {specialHolidays[holidayToday]}/>
                        <img className = "specialDayImageThree" src = {specialHolidays[holidayToday]}/>
                        <img className = "specialDayImageFour" src = {specialHolidays[holidayToday]}/>
                    </>

                ) : (

                    null

                )}

            </div>

            {EventInformer.length > 0 ? (

                <div className="eventList">

                    {EventInformer.slice().reverse().map((event, index) => (

                        <div key = {event["newId"]} className="navigationalElement notificationCard">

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

                        <div key = {task["newId"]} className="navigationalElement notificationCard">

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
                        
                        <div key = {timer["newId"]} className="navigationalElement notificationCard">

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