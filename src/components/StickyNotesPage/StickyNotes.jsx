import { useState } from "react";

import { useStickyNotes } from "../../providers/StickyNotes/UseStickyNotes.jsx";

import OpenNote from "./StickyNotesPageComponents/OpenNote.jsx";

import "./StickyNotes.css";


function StickyNotes (){

    const {StickyNotes, setStickyNotes} = useStickyNotes();

    const [noteOpened, setNoteOpened] = useState(-1);
    const [note, setNote] = useState("");
    const [title, setTitle] = useState("Untitled");

    const createNewNote = () => {

        setStickyNotes(prev => ({
            ...prev,

            [crypto.randomUUID()]: {
                "title": title,
                "note": note,
                "date": new Date().toLocaleString()
            }

        }));

        setNote("");
        setTitle("Untitled");

    };


    const deleteNote = (id) => {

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

                <div className="stickyNotesContainer">
    
                    {Object.entries(StickyNotes).map(([id, note]) => (

                        <div key={id} className="stickyNote">

                            <h2>{note["title"]}</h2>
                            <h3>Last opened: {note["date"]}</h3>

                            <div className="buttonrow">
                                <button className = "deleteButton" onClick={() => setNoteOpened(id)}> View </button>
                                <button className = "deleteButton" onClick = {() => deleteNote(id)}>X</button>
                            </div>

                        </div>
                    ))}

                </div>

                <div className="taskBox">
                    <h2>Title: </h2>

                    <textarea 
                        type="text"
                        value={title}
                        onChange={(e) => {setTitle(e.target.value)}}
                        placeholder="Untitled"
                    />

                    <h2>Content: </h2>

                    <textarea 
                        type="text"
                        value={note}
                        onChange={(e) => {setNote(e.target.value)}}
                        placeholder="Type your note here..."
                    />

                    
                    <button className = "buttonActive" onClick = {() => createNewNote()}>Create New Note</button>
                </div>

            </div>

        </>
                    
    );

}

export default StickyNotes;