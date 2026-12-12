/*
  [{event start date, event end date, event title}]
*/

import { useState, useEffect } from "react";
import { WhiteBoard_Context } from "./WhiteBoardContext.jsx";


export function WhiteBoardProvider({ children }) {

  const [WhiteBoard, setWhiteBoard] = useState(() => {
    try {
      const bound_Sequence_WhiteBoardStored = JSON.parse(localStorage.getItem("WhiteBoard"));
      return bound_Sequence_WhiteBoardStored ? bound_Sequence_WhiteBoardStored : "";
    } catch {
      return  "";
    }
  });


  useEffect(() => {
    localStorage.setItem("WhiteBoard", JSON.stringify(WhiteBoard));
  }, [WhiteBoard]);

  return (
    <WhiteBoard_Context.Provider value={{ WhiteBoard, setWhiteBoard }}>
      {children}
    </WhiteBoard_Context.Provider>
  );
  
}