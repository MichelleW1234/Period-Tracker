import {useState} from "react";

import {useTimer} from "../../providers/Timer/UseTimer.jsx";
import {useTimerInformer} from "../../providers/TimerInformer/UseTimerInformer.jsx";

import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";
import { buttonClickKey, deleteEntryKey } from "../../constants.js";

import NewTimer from "./TimerPageComponents/NewTimer.jsx";

import "./Timerscreen.css";



function Timerscreen (){

    const {Timer, setTimer} = useTimer();
    const {TimerInformer, setTimerInformer} = useTimerInformer();

    const [timerOpened, setTimerOpened] = useState(false);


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

        setTimerInformer(prev => {

            const copy = [...prev];
            
            if (copy.includes(id)) {
                return copy.filter(item => item !== id);
            } else {
                return copy;
            }
            
        });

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

        setTimerInformer(prev => {

            const copy = [...prev];
            
            if (copy.includes(id)) {
                return copy.filter(item => item !== id);
            } else {
                return [...prev, id];
            }
            
        });

    }



    const deleteTimer = (id) => {

        helpers_Player_UIIndicatorSounds(deleteEntryKey);

        setTimer(prev => {

            const { [id]: _, ...rest } = prev;
            return rest;
        });

        setTimerInformer(prev => {

            const copy = [...prev];
            
            if (copy.includes(id)) {
                return copy.filter(item => item !== id);
            } else {
                return copy;
            }
            
        });

    };




    return (

        <>

            {timerOpened &&
            <NewTimer
                setTimerOpened={setTimerOpened}
            />}

            <div className="content">

                {Object.keys(Timer).length === 0 ? (
                        
                    <div className="blankbox">
                        <h2>
                            Your timers will appear here.
                        </h2>
                    </div>
                
                ) : (

                    <div className="stickyNotesContainer">

                        {Object.entries(Timer).map(([id, timer]) => (

                            <div key = {id} className="timer">
                                <h3>Timer Amount Set: {new Date(Timer[id]["timerAmount"]).toISOString().slice(11, 19)}</h3>
                                <h3>Time Left:</h3>
                                <h3>{new Date(Timer[id]["timerAmount"] - Timer[id]["timeProgress"]).toISOString().slice(11, 19)}</h3>
                                <div className="buttonrow">

                                    {Timer[id]["timeProgress"] > 0 ? (

                                        <button className = "deleteButton" onClick = {() => resetTimer(id)}> &#x21BB; </button>

                                    ) : (

                                        <button className = "deleteButtonInactive"> &#x21BB; </button>

                                    )}
                                    

                                    {Timer[id]["timeProgress"] < Timer[id]["timeAmount"] ? (

                                        <button className = "deleteButton" onClick = {() => stoppingTimer(id)}>  {Timer[id]["timerStatus"] ? "\u23F8" : "\u25B6"} </button>

                                    ) : (

                                        <button className = "deleteButtonInactive">  {"\u25B6"} </button>

                                    )}

                                    <button className = "deleteButton" onClick = {() => deleteTimer(id)}> X </button>
                                </div>
                            </div>

                        ))}

                    </div>

                )}

                <button className = "buttonActive" onClick ={() => setTimerOpened(true)}> + </button>

            </div>

        </>
                                    
    );

}

export default Timerscreen;