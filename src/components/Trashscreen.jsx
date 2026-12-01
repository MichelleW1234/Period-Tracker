import { Link } from "react-router-dom";
import {useState} from "react";
import { useTime } from "../providers/UseTime.jsx";
import { useTimer } from "../providers/UseTimer.jsx";

import { useTrash } from "../providers/UseTrash.jsx";

import "./Trashscreen.css";
import { helpers_Player_UIIndicatorSounds } from "../helpers/helpers.js";
import { buttonClickKey, confirmedCreationKey, deleteEntryKey, selectKey } from "../constants.js";


function Trashscreen (){

    const {Trash} = useTrash();
    const {Time} = useTime();
    const {Timer, setTimer} = useTimer();
    
    const [selected, setSelected] = useState([]);

    

    const editSelected = (id) => {

        helpers_Player_UIIndicatorSounds(selectKey);

        if (selected.includes(id)){

            setSelected(prev => prev.filter(item => item !== id));

        } else {

            setSelected(prev => [...prev, id]);

        }

    }


    const restore = () => {

        helpers_Player_UIIndicatorSounds(confirmedCreationKey);

        setSelected([]);

    }

    const deletePermanently = () => {

        helpers_Player_UIIndicatorSounds(deleteEntryKey);

        setSelected([]);

    }

    const emptyTrash = () => {

        helpers_Player_UIIndicatorSounds(deleteEntryKey);

        setSelected([]);

    }


    
    return (    

        <>

            <div className="navigationalElement screen">

                <div className = "NavBarContainer">

                    {selected.length > 0 ? (

                        <>
                            <button className = "buttonActive" onClick = {() => restore()}> Restore </button>
                            <button className = "buttonActive"  onClick = {() => deletePermanently()}> Delete Permanently </button>
                        </>

                    ) : (

                        <>
                            <div className = "buttonInactive" > Restore </div>
                            <div className = "buttonInactive" > Delete Permanently </div>
                        </>

                    )}

                    <button className = {Object.entries(Trash).length > 0 ? "buttonActive" : "buttonInactive"}  onClick = {() => emptyTrash()}> Empty Trash </button>

                </div>

                <div className = "TrashOptionsContainer">

                    {Object.entries(Trash).length === 0 ? (

                        <h1 className = "TrashEmptyMessage">Trash is empty.</h1>
                    
                    ) : (

                        Object.entries(Trash).map(([id, item], index) => {

                            return (

                                <label key = {index} className="task">

                                    <input type="checkbox" checked = {selected.includes(id)} onChange={() => editSelected(id)} />
                                            
                                    <div className="eventDescription">

                                        {item["title"].length >= 75 ? (
            
                                            <h2>{item["title"].slice(0, 75) + "..."}</h2>
                                        
                                        ) : (

                                            <h2>{item["title"]}</h2>

                                        )}

                                        <div className="progressContainer"> 

                                            <div className="progressDates">
                                                <div className = "progressStart">
                                                    <h3>
                                                        {new Date(item["startDate"]).toLocaleString("en-US", {
                                                            month: "long",
                                                            day: "numeric",
                                                            year: "numeric"
                                                        })}
                                                    </h3>
                                                    <h3>
                                                        {new Date(item["startDate"]).toLocaleString("en-US", {
                                                            hour: "numeric",
                                                            minute: "2-digit"
                                                        })}
                                                    </h3>
                                                </div>

                                                <div className = "progressEnd">
                                                    <h3>
                                                        {new Date(item["endDate"]).toLocaleString("en-US", {
                                                            month: "long",
                                                            day: "numeric",
                                                            year: "numeric"
                                                        })}
                                                    </h3>
                                                    <h3>
                                                        {new Date(item["endDate"]).toLocaleString("en-US", {
                                                            hour: "numeric",
                                                            minute: "2-digit"
                                                        })}
                                                    </h3>
                                                </div>

                                            </div>


                                            <div className = "ProgressBar_ComponentContainer-Template--Progressionbar">

                                                {Array.from({ length: 100 }, (_, i) => i + 1).map(num => {

                                                    const notStarted = item["startDate"] > Time;

                                                    return(

                                                        notStarted ? (

                                                            <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--NotStarted"></div>

                                                        ) : (

                                                            num <= Math.min(100, Math.max(0, Math.floor(((Time - item["startDate"]) / (item["endDate"] - item["startDate"])) * 100))) ? (

                                                                <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--Done"></div>

                                                            ) : (

                                                                <div key = {num} className="ProgressBar_ComponentContainer-Template--ProgressionbarCell ProgressBar_ComponentContainer-Template--ProgressionbarCell--NotStarted"></div>

                                                            )

                                                        )

                                                    )
                                            
                                                })}

                                            </div>

                                        </div>

                                        <h3>Additional Notes: {item["details"]}</h3>

                                    </div>

                                </label>

                            )

                        })

                    )}

                </div>

                <div className="GeneralButtonsContainer">
                    <Link to = "/home" className="buttonActive" onClick={() => helpers_Player_UIIndicatorSounds(buttonClickKey)}> Back to Home </Link>
                </div>

            </div>
        
            {Object.keys(Timer).length !== 0 ? (

                <div className="timerClock">
                Timer!!!!!!
                </div>
                
            ) : (

                null

            )}
        
        </>

    );

}


export default Trashscreen;