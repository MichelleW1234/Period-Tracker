/*
  [{event start date, event end date, event title}]
*/

import { useState, useEffect } from "react";
import { StickyNotes_Context } from "./StickyNotesContext.jsx";


export function StickyNotesProvider({ children }) {

  const [StickyNotes, setStickyNotes] = useState(() => {
    try {
      const bound_Sequence_StickyNotesStored = JSON.parse(localStorage.getItem("StickyNotes"));
      return bound_Sequence_StickyNotesStored ? bound_Sequence_StickyNotesStored : {};
    } catch {
      return  {};
    }
  });


  useEffect(() => {
    localStorage.setItem("StickyNotes", JSON.stringify(StickyNotes));
  }, [StickyNotes]);

  return (
    <StickyNotes_Context.Provider value={{ StickyNotes, setStickyNotes }}>
      {children}
    </StickyNotes_Context.Provider>
  );
  
}