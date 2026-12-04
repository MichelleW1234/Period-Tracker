import {useState} from "react";

import Homescreen from "./CalendarPage/Homescreen.jsx";
import Timerscreen from "./TimerPage/Timerscreen.jsx";
import StickyNotes from "./StickyNotesPage/StickyNotes.jsx";

import { useTime } from "../providers/Time/UseTime.jsx";
import { useTimer } from "../providers/Timer/UseTimer.jsx";
import { useEventInformer } from "../providers/EventInformer/UseEventInformer.jsx";
import { useTaskInformer } from "../providers/TaskInformer/UseTaskInformer.jsx";
import { usePeriodData } from "../providers/PeriodData/UsePeriodData.jsx";
import { useTask } from "../providers/Task/UseTask.jsx";
import { useTimerInformer } from "../providers/TimerInformer/UseTimerInformer.jsx";

import { helpers_Player_UIIndicatorSounds } from "../helpers/helpers.js";
import { buttonClickKey, deleteEntryKey } from "../constants.js";

import "./UniversalPage.css";


function UniversalPage() {

    const {dayNow} = useTime();
    const {Task, setTask} = useTask();
    const {EventInformer, setEventInformer} = useEventInformer();
    const {TaskInformer, setTaskInformer} = useTaskInformer();
    const {PeriodData, setPeriodData} = usePeriodData();
    const {Timer, setTimer} = useTimer();
    const {TimerInformer, setTimerInformer} = useTimerInformer();


    const tasksToday = [...new Set(Object.values(Task).filter(task => task["date"] <= dayNow && task["status"] === false).map(task => task["date"]))]
                    .map(date => ({
                        date: date,
                        length: Object.values(Task).filter(task => task["date"] === date && task["status"] === false).length
                    }));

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
                        
                    }}> Sticky Notes </button>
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

                    <h1> Your Reminders: </h1>

                    {EventInformer.map((id, index) => (

                        <div key = {index} className="navigationalElement outerShell">

                        <div className="eventListCard">

                            <h1> {PeriodData[id]["title"].length > 50 ? PeriodData[id]["title"].slice(0, 50) + "..." : PeriodData[id]["title"]}</h1>
                            
                            {PeriodData[id]["remind"] === 0 ? (
                            
                                <h2> Reminder Scheduled: right now</h2>

                            ) : PeriodData[id]["remind"] === 1800000 ? (

                                <h2> Reminder Scheduled: in 30 minutes</h2>
                            
                            ) : PeriodData[id]["remind"] === 3600000 ? (

                                <h2> Reminder Scheduled: in 1 hour</h2>

                            ) : (

                                <h2> Reminder Scheduled: in 1 day</h2>

                            )}
                            
                            <h2> 
                            Starts: {new Date(PeriodData[id]["startDate"]).toLocaleString("en-US", {
                                                        month: "long",
                                                        day: "numeric",
                                                        year: "numeric",
                                                        hour: "numeric",
                                                        minute: "2-digit"
                                                    })}
                            </h2>
                            
                            <h2> Details: {PeriodData[id]["details"]} </h2>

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


            {TaskInformer["cleared"] === false ? (

                <div className="tasks">

                    <div className="outerShell">

                        <div className="todoListCard">

                            {tasksToday.length === 0 ? (

                                <h1 key = {tasksToday} className="navigationalElement"> You have no pending tasks. </h1>

                            ) : (
                                
                                <>

                                    <h1> You have: </h1>

                                    <div className="todoTaskList">
                                    {tasksToday.map((item, index) => (
                                        <h2 key={index} className="navigationalElement">
                                        &bull; {item["length"]} pending task(s) for {new Date(item["date"]).toLocaleDateString("en-US", {
                                                                                            month: "long",
                                                                                            day: "numeric",
                                                                                            year: "numeric"
                                                                                        })}.
                                        </h2>
                                    ))}
                                    </div>
                                
                                </>
                            
                            )}

                        </div>

                        <button className="deleteButton" onClick = {() => {
                    
                            helpers_Player_UIIndicatorSounds(deleteEntryKey);
                            
                            setTaskInformer(prev => ({

                                ...prev,
                                ["cleared"]: true

                            }));
                            
                        }}> X </button>

                    </div>

                </div>

            ) : (

                null

            )}

            {TimerInformer.length > 0 ? (

                <div className="timers">

                    {TimerInformer.map((id) => (

                        Timer[id]["timerStatus"] === true ? (

                            <div key={id} className="timer">
                                <h2>Timer Set For: {new Date(Timer[id]["timerAmount"]).toISOString().slice(11, 19)}</h2>
                                <h2>Amount Left: {new Date(Timer[id]["timerAmount"] - Timer[id]["timeProgress"]).toISOString().slice(11, 19)}</h2>
                                <button className = "deleteButton" onClick = {() => {
                                
                                    helpers_Player_UIIndicatorSounds(deleteEntryKey);
                                    setTimerInformer(prev => prev.filter(item => item !== id));

                                }}>X</button>
                            </div>

                        ) : (

                            null

                        )

                    ))}

                </div>
                
            ) : (

                null

            )}

        </>
    );
};

export default UniversalPage;