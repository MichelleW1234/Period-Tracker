
import { useStickyNotes } from "../../../providers/StickyNotes/UseStickyNotes.jsx";

import { useState, useRef } from "react";

import "./OpenNote.css";
import { helpers_Player_UIIndicatorSounds } from "../../../helpers/helpers.js";
import { cancelKey, confirmedCreationKey } from "../../../constants.js";



function OpenNote({ noteOpened, setNoteOpened }) {

    const { StickyNotes, setStickyNotes } = useStickyNotes();

    const [note, setNote] = useState(noteOpened in StickyNotes ? StickyNotes[noteOpened]["note"] : "");
    const [title, setTitle] = useState(noteOpened in StickyNotes ? StickyNotes[noteOpened]["title"] : "Untitled");

    const oldNote = useRef({ note, title });
    const areEqual = (obj1, obj2) => {

        return Object.keys(obj1).length === Object.keys(obj2).length
            && Object.keys(obj1).every(key => obj1[key] === obj2[key]);
    };

    //TODO: Make the other ones like this!!!!
    const isUnchanged = noteOpened in StickyNotes ? areEqual(oldNote.current, { note, title }) : false;

    

    const saveNote = () => {

        helpers_Player_UIIndicatorSounds(confirmedCreationKey);

        setStickyNotes(prev => ({
            ...prev,

            [noteOpened]: {
                "title": title === "" ? "Untitled" : title,
                "note": note,
                "date": new Date().toLocaleString()
            }

        }));

        setNoteOpened(-1);

    }

    return (

        <div className="screenFloatingFlag">

            <div className="content">

                <div className="stickyNoteBox">

                    <div className="section">
                        <h1>Title: </h1>
                        <textarea 
                            className="title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Untitled"
                            onBlur = {(e) => setTitle(e.target.value.trim() === "" ? "Untitled" : e.target.value)}
                        />
                    </div>

                    <div className="section">
                        <h1>Content: </h1>
                        <textarea 
                            className="note"
                            type="text"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Type your note here..."
                            onBlur = {(e) => setNote(e.target.value.trim())}
                        />
                    </div>

                    <div className="buttonrow">
                        <button className="buttonActive QuitAndClose" onClick={() => {
                            
                            helpers_Player_UIIndicatorSounds(cancelKey);
                            setNoteOpened(-1);
                            
                        }}>
                        Quit and Close
                        </button>

                        {isUnchanged ? (

                            <button className="buttonInactive">Save and Close</button>
                            
                        ) : (

                            <button className="buttonActive" onClick={() => saveNote()}>Save and Close</button>
                        )}

                    </div>

                </div>

            </div>

        </div>

    );
}

export default OpenNote;