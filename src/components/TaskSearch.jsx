import {useState, useRef} from "react";

import "./TaskSearch.css";
import { helpers_Player_UIIndicatorSounds } from "../helpers/helpers.js";
import { buttonClickKey } from "../constants.js";
import { useTask } from "../providers/UseTask.jsx";


function TaskSearch ({setTaskSearchActive}){

    const {Task, setTask} = useTask();

    const [titleLookup, setTitleLookup] = useState("");
    const [matchingTasks, setMatchingTasks] = useState([]);

    const editableRef = useRef(null);


    const handleChange = (evt) => {

        const newText = evt.target.value;

        const unformattedText = newText.replace(/<[^>]+>/g, "");

        // Uses non-html formatted text:
        setTitleLookup(unformattedText);
    
    };


    const findTitles = () => {

        helpers_Player_UIIndicatorSounds(buttonClickKey);

        const filteredTasks = [];

        for (const id in Task){

            if (Task[id]["title"].includes(titleLookup)){

                filteredTasks.push(id);

            }

        }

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

        setTaskSearchActive(false);
        setTitleLookup("");
        setMatchingTasks([]);

    }


    return (

        <div className = "navigationalElement screenFloatingFlag">

            <div className="content">

                <div className = "NavBarContainer">

                    <input
                        ref={editableRef}
                        type="text"
                        value={titleLookup}
                        onChange={(evt) => handleChange(evt)}
                        className="HomeNavBarLookup"
                        placeholder="Enter an task title..."
                    />

                    <button className="buttonActive" onClick = {() => findTitles()}> Find Task </button>

                </div>

                <div className="HomeNavBarSuggestionsContainer">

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

            </div>

            <button className = "buttonActive" onClick = {() => closeSearchBar()}> Close </button>

        </div>

                                    
    );

}

export default TaskSearch;