import {useState} from "react";

import {useTimer} from "../../providers/Timer/UseTimer.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";
import { buttonClickKey, deleteEntryKey } from "../../constants.js";

import NewTimer from "./TimerPageComponents/NewTimer.jsx";
import StopWatch from "./TimerPageComponents/StopWatch.jsx";

import "./Timerscreen.css";

import clock from "../../../assets/images/clock.png";



function Timerscreen (){

    const {Timer, setTimer} = useTimer();

    const [timerOpened, setTimerOpened] = useState(-1);


    const resetTimer = (id) => {

        helpers_Player_UIIndicatorSounds(buttonClickKey);

        setTimer(prev =>({

            ...prev,
            [id] : {
                ...prev[id], 
                "timeProgress": 0, 
                "timerStatus": false,
                "alarmTriggered" : false
            }
        
        }));

    }


    const stoppingTimer = (id) => {

        helpers_Player_UIIndicatorSounds(buttonClickKey);

        setTimer(prevTimer => ({

          ...prevTimer,
            [id]: {
                ...prevTimer[id],
                "timerStatus": !prevTimer[id]["timerStatus"]
            }

        }));

    }



    const deleteTimer = (id) => {

        helpers_Player_UIIndicatorSounds(deleteEntryKey);

        setTimer(prev => {

            const { [id]: _, ...rest } = prev;
            return rest;
        });

    };




    return (

        <>

            {timerOpened !== -1 &&
            <NewTimer
                timerOpened={timerOpened}
                setTimerOpened={setTimerOpened}
            />}

            <div className="content">

                <div className="overallContainer">

                    <div className="outerStickyNotesContainer">

                        <div className="timerContainer">

                            {Object.keys(Timer).length === 0 ? (
                        
                                <div className="blankTimer">
                                    <img src={clock}/>
                                    <h1>
                                        Your timers appear here.
                                    </h1>
                                </div>
                            
                            ) : (

                                Object.entries(Timer).slice().reverse().map(([id, timer]) => (

                                    <div key = {id} className="timer">
                                        <div className="eventButtonRow">
                                            <button className = "deleteButton" onClick = {() => {
                                                
                                                helpers_Player_UIIndicatorSounds(buttonClickKey);
                                                setTimerOpened(id);
                                            
                                            }}> &#9776; </button>
                                            <button className = "deleteButton" onClick = {() => deleteTimer(id)}> X </button>
                                        </div>

                                        <div className="timerContent">

                                            <h1 className = "timerTime">{new Date(Timer[id]["timerAmount"] - Timer[id]["timeProgress"]).toISOString().slice(11, 19)}</h1>

                                            <div className="progressContainer"> 

                                                <div className="progressDates">

                                                    <div className = "progressStart">
                                                        <h2>
                                                            00:00:00
                                                        </h2>
                                                    </div>

                                                    <div className = "progressEnd">
                                                        <h2>
                                                            {new Date(Timer[id]["timerAmount"]).toISOString().slice(11, 19)}
                                                        </h2>
                                                    </div>

                                                </div>

                                                <div className = "ProgressBar_ComponentContainer-Template--Progressionbar">

                                                    {Array.from({ length: 100 }, (_, i) => i + 1).map(num => {

                                                        const notStarted = Timer[id]["timeProgress"] === 0 && Timer[id]["timerStatus"] === false;

                                                        return(

                                                            notStarted ? (

                                                                <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--NotStarted"></div>

                                                            ) : (

                                                                num <= Math.min(100, Math.max(0, Math.floor((Timer[id]["timeProgress"] / Timer[id]["timerAmount"]) * 100))) ? (

                                                                    <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--Done"></div>

                                                                ) : (

                                                                    <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--NotStarted"></div>

                                                                )

                                                            )

                                                        )
                                                
                                                    })}

                                                </div>

                                            </div>

                                            <div className="buttonrow">

                                                {Timer[id]["timeProgress"] > 0 ? (

                                                    <button className = "buttonActive" onClick = {() => resetTimer(id)}> &#x21BB; </button>

                                                ) : (

                                                    <button className = "buttonInactive"> &#x21BB; </button>

                                                )}
                                                

                                                {Timer[id]["timeProgress"] < Timer[id]["timerAmount"] ? (

                                                    <button className = {Timer[id]["timerStatus"] ? "buttonChosen" : "buttonActive"} onClick = {() => stoppingTimer(id)}>  {"\u25B6"}</button>

                                                ) : (

                                                    <button className = "buttonInactive">  {"\u25B6"} </button>

                                                )}

                                            </div>
                                        </div>
                                    </div>

                                ))

                            )}


                        </div>

                        <button className = "longButton2" onClick ={() => {

                            helpers_Player_UIIndicatorSounds(buttonClickKey);
                            setTimerOpened(crypto.randomUUID());
                        
                        }}>
                            <img src={clock}/>
                            <h1> + </h1>
                        </button>

                    </div>

                    <StopWatch />

                </div>

            </div>

        </>
                                    
    );

}

export default Timerscreen;