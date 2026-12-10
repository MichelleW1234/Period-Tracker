import {useState} from "react";

import {useTimer} from "../../providers/Timer/UseTimer.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";
import { buttonClickKey, deleteEntryKey } from "../../constants.js";

import NewTimer from "./TimerPageComponents/NewTimer.jsx";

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

                {Object.keys(Timer).length === 0 ? (
                        
                    <div className="blankboxUniversal">
                        <img src={clock}/>
                        <h1>
                            Your timers appear here.
                        </h1>
                    </div>
                
                ) : (

                    <div className="stickyNotesContainer">

                        {Object.entries(Timer).slice().reverse().map(([id, timer]) => (

                            <div key = {id} className="timer">
                                <h1>Timer Amount Set: {new Date(Timer[id]["timerAmount"]).toISOString().slice(11, 19)}</h1>
                                <h1>Time Left: {new Date(Timer[id]["timerAmount"] - Timer[id]["timeProgress"]).toISOString().slice(11, 19)}</h1>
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
                                <div className="eventButtonRow">
                                    <button className = "deleteButton" onClick = {() => setTimerOpened(id)}> &#9776; </button>
                                    <button className = "deleteButton" onClick = {() => deleteTimer(id)}> X </button>
                                </div>
                            </div>

                        ))}

                    </div>

                )}

                <button className = "longButton2" onClick ={() => setTimerOpened(crypto.randomUUID())}> + </button>

            </div>

        </>
                                    
    );

}

export default Timerscreen;