import {useStopWatch} from "../../../providers/StopWatch/UseStopWatch.jsx";

import flag from "../../../../assets/images/flag.png";

import "./StopWatch.css";
import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";
import { buttonClickKey, confirmedCreationKey, deleteEntryKey } from "../../../constants.js";



function StopWatch() {

    const {StopWatch, setStopWatch} = useStopWatch();

    return (
        <div className="stopwatch">

            <div className="stopWatchTime">
                <h1> {new Date(StopWatch["totalTime"]).toISOString().slice(11, 19)} </h1>
            </div>

            <div className="stopwatchLapsContainer">

                {StopWatch["laps"].length === 0 ? (

                    <div className="blankboxStopwatch">
                        <img src={flag}/>
                        <h2> Your stamps appear here. </h2>
                    </div>

                ) : (

                    <div className="lapsContainer">

                        {StopWatch["laps"].slice().reverse().map((lap, index) => (

                            <div key={index} className="lap">
                                <h2> Lap {StopWatch["laps"].length - index}: {new Date(lap).toISOString().slice(11, 19)} </h2>
                                <button className = "deleteButton" onClick = {() => {

                                                                                        helpers_Player_UIIndicatorSounds(deleteEntryKey);

                                                                                        setStopWatch(prev => {
                                                                                            let copy = [...prev["laps"]];
                                                                                            copy.splice(index, 1);
                                                                                            return {
                                                                                                ...prev,
                                                                                                "laps": copy
                                                                                            };
                                                                                        })
                                                                                    }}
                                > X </button>
                            </div>
                        
                        ))}

                    </div>

                )}

                {StopWatch["status"] ? (

                    <button className = "addCalendarItemButton" onClick={() => {

                        helpers_Player_UIIndicatorSounds(confirmedCreationKey);
                        
                        setStopWatch(prev => ({
                            ...prev, 
                            "laps": [...prev["laps"], prev["totalTime"]]
                        }))}
                        
                    }>
                        <img src ={flag}/>
                        <h2>+</h2>
                    </button>

                ) : (

                    <button className = "addCalendarItemButtonInactive">
                        <img src ={flag}/>
                        <h2>+</h2>
                    </button>

                )}
                
            </div>

            <div className="buttonrow"> 

                {StopWatch["totalTime"] > 0 ? (
                
                    <button className = "buttonActive" onClick = {() => {
                        
                        helpers_Player_UIIndicatorSounds(buttonClickKey);
                        setStopWatch(prev => ({
                            ...prev, 
                            "totalTime": 0, 
                            "laps": [],
                            "status": false
                        }))}
                        
                    }> &#x21BB; </button>

                ) : (

                    <button className = "buttonInactive"> &#x21BB; </button>

                )}

                {StopWatch["totalTime"] < 86399000 ? (

                    <button className = {StopWatch["status"] ? "buttonChosen" : "buttonActive"} onClick = {() => {
                        
                        helpers_Player_UIIndicatorSounds(buttonClickKey);
                        setStopWatch(prev => ({...prev, "status": !prev["status"]}))}
                        
                    }> {"\u25B6"} </button>

                ) : (

                    <button className = "buttonInactive"> {"\u25B6"} </button>

                )}
               
            </div>
            
        </div>
    );

}

export default StopWatch;