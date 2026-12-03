
import { useStickyNotes } from "../../../providers/StickyNotes/UseStickyNotes.jsx";

function OpenNote({ noteOpened, setNoteOpened }) {

    const { StickyNotes, setStickyNotes } = useStickyNotes();
    

    return (

        <div className="screenFloatingFlag">

            <div className="content">

                <textarea 
                    type="text"
                    value={StickyNotes[noteOpened]["title"]}
                    onChange={(e) => {setStickyNotes(prev => ({
                        ...prev,
                        [noteOpened]: {
                            ...prev[noteOpened],
                            "title": e.target.value
                        }
                    }))}}
                    placeholder="Type your note here..."
                />

                <textarea 
                    type="text"
                    value={StickyNotes[noteOpened]["note"]}
                    onChange={(e) => {setStickyNotes(prev => ({
                        ...prev,
                        [noteOpened]: {
                            ...prev[noteOpened],
                            "note": e.target.value
                        }
                    }))}}
                    placeholder="Type your note here..."
                />

                <button onClick={() => {

                    setNoteOpened(-1);
                    setStickyNotes(prev => ({
                        ...prev,
                        [noteOpened]: {
                            ...prev[noteOpened],
                            "date": new Date().toLocaleString()
                        }
                    }))

                }}>Close</button>

            </div>

        </div>

    );
}

export default OpenNote;