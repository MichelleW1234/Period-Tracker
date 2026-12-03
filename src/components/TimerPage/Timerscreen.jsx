import {useState} from "react";
import { Link } from "react-router-dom";

import {useTime} from "../../providers/Time/UseTime.jsx";
import {useTimer} from "../../providers/Timer/UseTimer.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";
import { buttonClickKey, selectKey } from "../../constants.js";

import "./Timerscreen.css";



function Timerscreen (){

    const {Time} = useTime();
    const {Timer, setTimer} = useTimer();

    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(60);
    const [seconds, setSeconds] = useState(60);



    const creatingTimer = () => {

        helpers_Player_UIIndicatorSounds(buttonClickKey);

        const addedTime = (hours * 60 * 60 * 1000) + (minutes * 60 * 1000) + (seconds * 1000);

        setTimer(prev =>({

            ...prev,
            [crypto.randomUUID()] : {
                "timerAmount": addedTime,
                "timeProgress": 0, 
                "timerStatus": false
            }
        
        }));

    }


    const resetTimer = (id) => {

        helpers_Player_UIIndicatorSounds(buttonClickKey);

        setTimer(prev =>({

            ...prev,
            [id] : {
                ...prev[id], 
                "timeProgress": 0, 
                "timerStatus": false
            }
        
        }));

    }


    const stoppingTimer = (id) => {

        helpers_Player_UIIndicatorSounds(buttonClickKey);

        setTimer(prevTimer => ({

          ...prevTimer,
            [id]: {
                ...prevTimer[id],
                timerStatus: false
            }

        }));

    }


    return (

        <>

            <div className="content">

                <div>

                    <div>
                        <h1>Saved Timers</h1>

                    </div>

                    <div>

                        {Object.keys(Timer).length !== 0 ? (

                            <div className="timer">
                                <h3>Timer Amount Set: {new Date(Timer["timerAmount"]).toISOString().slice(11, 19)}</h3>
                                <h3>Time Left:</h3>
                                <h3>{new Date(Timer["timerAmount"] - Timer["timeProgress"]).toISOString().slice(11, 19)}</h3>
                            </div>

                        ) : (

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

                        )}

                        <button className = "buttonActive" onClick ={() => creatingTimer()}> + </button>

                    </div>

                </div>

                <div className="buttonrow">

                    <button className = "buttonActive" onClick = {() => resetTimer()}> &#x21BB; </button>
                    <button className = "buttonActive" onClick = {() => stoppingTimer()}>  {Timer["timerStatus"] ? "\u23F8" : "\u25B6"} </button>

                </div>

            </div>

            <div className="buttonrow">
                <Link to ="/home" className = "buttonActive" onClick = {() => helpers_Player_UIIndicatorSounds(buttonClickKey)}> Go Home </Link>
            </div>

        </>

                                    
    );

}

export default Timerscreen;