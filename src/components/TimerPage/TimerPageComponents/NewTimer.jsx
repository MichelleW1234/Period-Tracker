import { useState } from "react";
import { useTimer } from "../../../providers/Timer/UseTimer.jsx";
import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";
import { buttonClickKey, selectKey } from "../../../constants.js";
import {useTimerInformer} from "../../../providers/TimerInformer/UseTimerInformer.jsx";

import "./NewTimer.css";



function NewTimer({setTimerOpened}) {

    const {Timer, setTimer} = useTimer();
    const {TimerInformer, setTimerInformer} = useTimerInformer();
    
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
                "timerStatus": true
            }
        
        }));

        setTimerInformer(prev => [...prev, newId]);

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
                    />

                    <h2>Seconds: </h2>
                    <input 
                        className="input"
                        type="number"
                        min="0"
                        max="59"
                        step="1"
                        value={seconds}
                        onChange={(e) => {
                            
                            helpers_Player_UIIndicatorSounds(selectKey);
                            setSeconds(e.target.value);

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