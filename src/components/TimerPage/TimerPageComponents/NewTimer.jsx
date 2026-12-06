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

                            //TODO!!!!


                            setHours(() => {

                                const value = e.target.value;
                                if (value < 0){

                                    return 1;

                                } else {

                                    return value;

                                }

                            });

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

                            //TODO!!!!


                            setMinutes(() => {

                                const value = e.target.value;

                                if (value < 0){

                                    return 0;

                                } else if (value > 59){

                                    return 59;

                                } else {

                                    return value;

                                }

                            });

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

                            //TODO!!!!

                            setSeconds(() => {

                                const value = e.target.value;
                                if (value < 1){

                                    return 1;

                                } else if (value > 59){

                                    return 59;

                                } else {

                                    return value;

                                }

                            });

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