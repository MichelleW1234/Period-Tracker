
import { useContext } from "react";
import { WhiteBoard_Context } from "./WhiteBoardContext.jsx";

export function useWhiteBoard() {
    return useContext(WhiteBoard_Context);
}