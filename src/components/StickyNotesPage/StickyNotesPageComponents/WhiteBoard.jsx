import { useWhiteBoard } from "../../../providers/WhiteBoard/UseWhiteBoard.jsx";

import "./WhiteBoard.css";


function WhiteBoard() {

    const { WhiteBoard, setWhiteBoard } = useWhiteBoard();

    return (
        
        <textarea 
            className="whiteBoard"
            placeholder="Write anything..."
            value={WhiteBoard}
            onChange={(e) => setWhiteBoard(e.target.value)}
        > 
        </textarea>

    );

}

export default WhiteBoard;