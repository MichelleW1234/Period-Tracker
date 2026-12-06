import { useState } from "react";

import { useTimer } from "../../../providers/Timer/UseTimer.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";
import { buttonClickKey, selectKey } from "../../../constants.js";

import "./NewTimer.css";



function NewTimer({setTimerOpened}) {

    const {Timer, setTimer} = useTimer();
    
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(60);
    const [seconds, setSeconds] = useState(60);


    
    const creatingTimer = () => {

        helpers_Player_UIIndicatorSounds(buttonClickKey);

        const addedTime = (hours * 60 * 60 * 1000) + (minutes * 60 * 1000) + (seconds * 1000);

        const newId = crypto.randomUUID();

        setTimer(prev =>({

            ...prev,
            [newId] : {
                "timerAmount": addedTime,
                "timeProgress": 0, 
                "timerStatus": true,
                "alarmTriggered" : false
            }
        
        }));

        setTimerOpened(false);

    }
    

    return (

        <div className="screenFloatingFlag">

            <div className="content">

                <div className="timer">
                
                    <h2>Hours: </h2>
                    <input
                        className="input"
                        type="number"
                        min="0"
                        step="1"
                        value={hours}
                        onChange={(e) => {
                            
                            helpers_Player_UIIndicatorSounds(selectKey);
                            setHours(e.target.value);

                        }}
                        onBlur={() => {

                            if (hours === "" || Number(hours) < 0) {
                                setHours(0);
                            }

                        }}
                    />

                    <h2>Minutes: </h2>
                    <input 
                        className="input"
                        type="number"
                        min="0"
                        max="59"
                        step="1"
                        value={minutes}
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

                    <h2>Seconds: </h2>
                    <input 
                        className="input"
                        type="number"
                        min="1"
                        max="59"
                        step="1"
                        value={seconds}
                        onChange={(e) => {
                            
                            helpers_Player_UIIndicatorSounds(selectKey);
                            setSeconds(e.target.value);

                        }}
                        onBlur={() => {

                            if (seconds === "" || Number(seconds) < 1) {
                                setSeconds(1);
                            } else if (Number(seconds) > 59) {
                                setSeconds(59);
                            }

                        }}
                    />

                </div>

                <div className="buttonrow">
                    <button className="buttonActive" onClick={() => setTimerOpened(false)}>Quit</button>
                    <button className="buttonActive" onClick={() => creatingTimer()}>Create Timer</button>
                </div>

            </div>

        </div>

    );
}

export default NewTimer;