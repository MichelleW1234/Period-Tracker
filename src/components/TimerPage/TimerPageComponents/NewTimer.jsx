import { useState, useRef } from "react";

import { useTimer } from "../../../providers/Timer/UseTimer.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";
import { errorKey, cancelKey, confirmedCreationKey, selectKey } from "../../../constants.js";

import "./NewTimer.css";



function NewTimer({timerOpened, setTimerOpened}) {

    const {Timer, setTimer} = useTimer();
    
    const [hours, setHours] = useState(timerOpened in Timer ? Math.floor((Timer[timerOpened]["timerAmount"]) / 3600000) : 0);
    const [minutes, setMinutes] = useState(timerOpened in Timer ? Math.floor((Timer[timerOpened]["timerAmount"] % 3600000) / 60000) : 5);
    const [seconds, setSeconds] = useState(timerOpened in Timer ? Math.floor((Timer[timerOpened]["timerAmount"] % 60000) / 1000) : 0);
    const [timerStatus, setTimerStatus] = useState(timerOpened in Timer ? Timer[timerOpened]["timerStatus"] : true);
    const [error, setError] = useState("");


    const addedTime = (hours * 60 * 60 * 1000) + (minutes * 60 * 1000) + (seconds * 1000);
    const oldTimer = useRef({
                            "timerAmount": addedTime,
                            "timerStatus": timerStatus
                        });
    const areEqual = (obj1, obj2) => {

        return Object.keys(obj1).length === Object.keys(obj2).length
            && Object.keys(obj1).every(key => obj1[key] === obj2[key]);

    };
    const isUnchanged = timerOpened in Timer ? areEqual(oldTimer.current, { "timerAmount": addedTime, "timerStatus": timerStatus }) : false;

    const timeoutRef= useRef(null);

    


    const errorMessageTimer = () => {
  
        setError("ERROR: Minimum timer length is 5 seconds.");

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            setError("");
            timeoutRef.current = null;
        }, 5000);
        
    }


    const creatingTimer = () => {

        if (addedTime < 5000) {

            helpers_Player_UIIndicatorSounds(errorKey);
            errorMessageTimer();

        } else {

            helpers_Player_UIIndicatorSounds(confirmedCreationKey);

            setTimer(prev =>({

                ...prev,
                [timerOpened] : {
                    "timerAmount": addedTime,
                    "timeProgress": 0, 
                    "timerStatus": timerStatus,
                    "alarmTriggered" : false
                }
            
            }));

            setTimerOpened(-1);

        }

    }
    

    return (

        <div className="screenFloatingFlag">

            <div className="content">

                <div className="timerCreation">

                    <div className="timerCreationContent">
                        <div className="testing">
                            <h1>Hours:</h1>
                            <div></div>
                            <h1>Minutes:</h1>
                            <div></div>
                            <h1>Seconds: </h1>
                        </div>

                        <div className="testing">

                            <input
                                className="timerInput"
                                type="number"
                                min="0"
                                max="23"
                                step="1"
                                value={hours}
                                onClick = {(e) => {
                                    helpers_Player_UIIndicatorSounds(selectKey);
                                }}
                                onChange={(e) => {
                                    
                                    helpers_Player_UIIndicatorSounds(selectKey);
                                    setHours(e.target.value);

                                }}
                                onBlur={() => {

                                    if (hours === "" || Number(hours) < 0) {
                                        setHours(0);
                                    } else if (Number(hours) > 23) {
                                        setHours(23);
                                    }

                                }}
                            />

                            <div className="timerGaps">
                                <div></div>
                                <div></div>
                            </div>
          
                            <input 
                                className="timerInput"
                                type="number"
                                min="0"
                                max="59"
                                step="1"
                                value={minutes}
                                onClick = {(e) => {
                                    helpers_Player_UIIndicatorSounds(selectKey);
                                }}
                                onChange={(e) => {
                                    
                                    helpers_Player_UIIndicatorSounds(selectKey);
                                    setMinutes(e.target.value);

                                }}
                                onBlur={() => {

                                    if (minutes === "" || Number(minutes) < 0) {
                                        setMinutes(0);
                                    } else if (Number(minutes) > 59) {
                                        setMinutes(59);
                                    }

                                }}
                            />

                            <div className="timerGaps">
                                <div></div>
                                <div></div>
                            </div>

                            <input 
                                className="timerInput"
                                type="number"
                                min="0"
                                max="59"
                                step="1"
                                value={seconds}
                                onClick = {(e) => {
                                    helpers_Player_UIIndicatorSounds(selectKey);
                                }}
                                onChange={(e) => {
                                    
                                    helpers_Player_UIIndicatorSounds(selectKey);
                                    setSeconds(e.target.value);

                                }}
                                onBlur={() => {

                                    if (seconds === "" || Number(seconds) < 0) {
                                        setSeconds(0);
                                    } else if (Number(seconds) > 59) {
                                        setSeconds(59);
                                    }

                                }}
                            />

                        </div>
                    </div>

                    <div className="section">
                        <h1>Set Timer Status: </h1>
                        <label className="timerCheckbox">
                            <input 
                                type="checkbox" 
                                checked={timerStatus}
                                onChange={(e) => {
                                    
                                    helpers_Player_UIIndicatorSounds(selectKey);
                                    setTimerStatus(e.target.checked);
                                
                                }}
                            />
                            Start timer on creation
                        </label>
                    </div>

                    <p className="timerError">{error}</p>

                    <div className="buttonrow">

                        <button className="buttonActive QuitAndClose" onClick={() => {
                            
                            helpers_Player_UIIndicatorSounds(cancelKey);
                            setTimerOpened(-1);
                        
                        }}>Quit and Close</button>

                        {isUnchanged ? (

                            <button className="buttonInactive">Save and Close</button>

                        ) : (
                            
                            <button className="buttonActive SaveAndClose" onClick={() => creatingTimer()}>Save and Close</button>

                        )}
                        
                    </div>

                </div>

            </div>

        </div>

    );
}

export default NewTimer;