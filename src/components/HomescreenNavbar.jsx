import { Link } from "react-router-dom";
import {useState, useRef} from "react";

import "./HomescreenNavbar.css";
import { usePeriodData } from "../providers/UsePeriodData.jsx";
import { useCurrentEvent } from "../providers/UseCurrentEvent.jsx";
import { helpers_Player_UIIndicatorSounds } from "../helpers/helpers.js";
import { buttonClickKey } from "../constants.js";
import { useTime } from "../providers/UseTime.jsx";
import { useTask } from "../providers/UseTask.jsx";


function HomescreenNavbar (){

    const {Time} = useTime();
    const {PeriodData} = usePeriodData();
    const {setCurrentEvent} = useCurrentEvent();
    const {Task, setTask} = useTask();

    const [titleLookup, setTitleLookup] = useState("");
    const [matchingDocuments, setMatchingDocuments] = useState([]);
    const [matchingTasks, setMatchingTasks] = useState([]);
    const [barIsActive, setBarIsActive] = useState(false);

    const editableRef = useRef(null);


    const handleChange = (evt) => {

        const newText = evt.target.value;

        const unformattedText = newText.replace(/<[^>]+>/g, "");

        // Uses non-html formatted text:
        setTitleLookup(unformattedText);
    
    };


    const findTitles = () => {

        helpers_Player_UIIndicatorSounds(buttonClickKey);

        setBarIsActive(true);

        const filteredDocuments = [];
        const filteredTasks = [];

        for (const id in PeriodData){

            if (PeriodData[id]["title"].includes(titleLookup)){

                filteredDocuments.push(id);

            }

        }


        for (const id in Task){

            if (Task[id]["title"].includes(titleLookup)){

                filteredTasks.push(id);

            }

        }

        setMatchingDocuments(filteredDocuments);
        setMatchingTasks(filteredTasks);

    }



    const deleteTask = (id) => {

        helpers_Player_UIIndicatorSounds(deleteEntryKey);

        setTask(prev => {

            let copy = { ...prev };
            delete copy[id];
            return copy;

        });

    }



    const closeSearchBar = () => {

        helpers_Player_UIIndicatorSounds(buttonClickKey);
        setBarIsActive(false);
        setTitleLookup("");
        setMatchingDocuments([]);

    }


    return (

        <>
            <div className = "NavBarContainer">

                <input
                    ref={editableRef}
                    type="text"
                    value={titleLookup}
                    onChange={(evt) => handleChange(evt)}
                    className="HomeNavBarLookup"
                    placeholder="Enter an event title..."
                />

                <button className="buttonActive" onClick = {() => findTitles()}> Find Event </button>
                <Link to="/trash" className="buttonActive" onClick={() => helpers_Player_UIIndicatorSounds(buttonClickKey)}> Go to Trash </Link>


            {barIsActive ? (

                <div className = "HomeNavBarSuggestionsFlag">

                    <div className="HomeNavBarSuggestionsContainer">

                        {matchingDocuments.length === 0 ? (

                            <h1> No results... </h1>

                        ) : (

                            Object.entries(PeriodData).map(([id, item], index) => {

                                const finalTitle = PeriodData[id]["title"].length > 30 ? PeriodData[id]["title"].slice(0, 30) + "..." 
                                    : PeriodData[id]["title"];

                                return (

                                    matchingDocuments.includes(id) ? (

                                        <div key = {index} className="event">
                                        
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
                                            
                                            <div className="eventButtonRow">
                                            
                                                <Link
                                                    className= "deleteButton"
                                                    to = "/event" 
                                                    onClick = {() => {
    
                                                        helpers_Player_UIIndicatorSounds(buttonClickKey);
                                                        
                                                        setCurrentEvent({"start": new Date(new Date(item["startDate"]).getFullYear(), new Date(item["startDate"]).getMonth(), new Date(item["startDate"]).getDate()).getTime(), 
                                                                        "startTime": new Date(item["startDate"]).toLocaleTimeString("en-US", {
                                                                            hour: "2-digit",
                                                                            minute: "2-digit",
                                                                            hour12: false
                                                                            }), 
                                                                        "end": new Date(new Date(item["endDate"]).getFullYear(), new Date(item["endDate"]).getMonth(), new Date(item["endDate"]).getDate()).getTime(), 
                                                                        "endTime": new Date(item["endDate"]).toLocaleTimeString("en-US", {
                                                                            hour: "2-digit",
                                                                            minute: "2-digit",
                                                                            hour12: false
                                                                            }), 
                                                                        "title": item["title"],
                                                                        "id": id,
                                                                        "remind": item["remind"],
                                                                        "reminderTriggered": item["reminderTriggered"],
                                                                        "details": ""
                                                        });
                                                                        
                                                    }}
                                                >
                                                    &#9776;
                                                </Link>  
                                                <button className="deleteButton" onClick = {() => {
    
                                                    helpers_Player_UIIndicatorSounds(deleteEntryKey);
                                                    
                                                    deleteEvent(id);
                                                
                                                }}>&times;</button>
    
                                            </div>
    
                                        </div>

                                    ) : (

                                        null

                                    )
                                   
                                )
                            })

                        )}

                        {matchingTasks.length === 0 ? (

                            <h1> No results... </h1>

                        ) : (

                            <div className = "taskSlots">

                                {Object.entries(Task).map(([id, item], index) => {

                                    return (

                                        matchingTasks.includes(id) ? (

                                            <div key = {index} className="taskSlot">
                                                <h2>{item["title"]}</h2>
                                                <h3>Date: {new Date(item["date"]).toLocaleDateString("en-US", {
                                                    month: "long",
                                                    day: "numeric",
                                                    year: "numeric"
                                                    })}
                                                </h3>
                                                <button className="deleteButton" onClick = {() => deleteTask(id)}>&times;</button>
                                            </div>

                                        ) : (

                                            null

                                        )
                                    
                                    )

                                })}
                                
                            </div>

                        )}
                        
                    </div>

                    <button className = "buttonActive" onClick = {() => closeSearchBar()}> Close </button>

                </div>

            ) : (

                null

            )}

            </div>
        </>
                                    
    );

}

export default HomescreenNavbar;