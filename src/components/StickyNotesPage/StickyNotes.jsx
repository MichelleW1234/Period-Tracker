import { useState } from "react";

import { useStickyNotes } from "../../providers/StickyNotes/UseStickyNotes.jsx";

import OpenNote from "./StickyNotesPageComponents/OpenNote.jsx";
import Whiteboard from "./StickyNotesPageComponents/WhiteBoard.jsx";

import "./StickyNotes.css";
import { buttonClickKey, deleteEntryKey } from "../../constants.js";
import { helpers_Player_UIIndicatorSounds } from "../../helpers/helpers.js";

import stickyNote from "../../../assets/images/stickyNote.png";


function StickyNotes (){

    const {StickyNotes, setStickyNotes} = useStickyNotes();

    const [noteOpened, setNoteOpened] = useState(-1);


    const deleteNote = (id) => {

        helpers_Player_UIIndicatorSounds(deleteEntryKey);

        setStickyNotes(prev => {

            const { [id]: _, ...rest } = prev;
            return rest;
        });

    };


    return (

        <>

            {noteOpened !== -1 &&
            <OpenNote
                noteOpened={noteOpened}
                setNoteOpened={setNoteOpened}
            />}

            <div className="content">

                <div className="overallContainer">

                    <div className="outerStickyNotesContainer"> 

                        <div className="stickyNotesContainer">

                            {Object.keys(StickyNotes).length === 0 ? (
                                    
                                <div className="blankStickyNote">
                                    <img src={stickyNote}/>
                                    <h1>
                                        Your post-it notes appear here.
                                    </h1>
                                </div>
                            
                            ) : (

                                Object.entries(StickyNotes).sort((a, b) => new Date(b[1]["date"]) - new Date(a[1]["date"])).map(([id, note]) => (

                                    <div key={id} className="stickyNote">

                                        <div className="noteContent">
                                            <h1>{note["title"].length > 25 ? note["title"].slice(0, 25) + "..." : note["title"]}</h1>
                                            <h2>Last saved: {note["date"]}</h2>
                                            <h2>Content: {note["note"].length > 25 ? note["note"].slice(0, 25) + "..." : note["note"]}</h2>
                                        </div>

                                        <div className="eventButtonRow">
                                            <button className = "deleteButton" onClick={() => {
                                                
                                                helpers_Player_UIIndicatorSounds(buttonClickKey);
                                                setNoteOpened(id);
                                                
                                            }}> &#9776; </button>
                                            <button className = "deleteButton" onClick = {() => deleteNote(id)}>X</button>
                                        </div>

                                    </div>

                                ))


                            )}

                        </div>

                        <button className="longButton2" onClick = {() => {
                        
                            helpers_Player_UIIndicatorSounds(buttonClickKey);
                            setNoteOpened(crypto.randomUUID());
                        
                        }}>

                            <img src={stickyNote}/>
                            <h1>
                                +
                            </h1>
                        </button>

                    </div>

                    <Whiteboard/>

                </div>

            </div>

        </>
                    
    );

}

export default StickyNotes;