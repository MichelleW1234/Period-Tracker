import {useState} from "react";
import { Link } from "react-router-dom";

import "./Timerscreen.css";
import { helpers_Player_UIIndicatorSounds } from "../helpers/helpers.js";
import { buttonClickKey } from "../constants.js";
import {useTime} from "../providers/UseTime.jsx";


function Timerscreen (){

    const {Time} = useTime();

    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(60);
    const [seconds, setSeconds] = useState(60);


    return (

        <div className = "navigationalElement screen">

            <div className="NavBarContainer">
                <button className = "buttonActive"> View Saved Timers</button>
            </div>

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

                <button className = "buttonActive"> Start Timer </button>

            </div>

            <div className="buttonrow">
                <Link to ="/home" className = "buttonActive" onClick = {() => helpers_Player_UIIndicatorSounds(buttonClickKey)}> Go Home </Link>
            </div>

        </div>

                                    
    );

}

export default Timerscreen;