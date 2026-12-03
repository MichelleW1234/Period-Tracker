
import { useContext } from "react";
import { StickyNotes_Context } from "./StickyNotesContext.jsx";

export function useStickyNotes() {
    return useContext(StickyNotes_Context);
}