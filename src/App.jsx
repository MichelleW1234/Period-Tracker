import {HashRouter, Routes, Route} from "react-router-dom";

import Homescreen from "./components/Homescreen.jsx";
import ViewingFlag from "./components/ViewingFlag.jsx";
import EditingFlag from "./components/EditingFlag.jsx";

import './App.css';

function App() {

  return (
    <>
      <HashRouter>
        <Routes>
          <Route index element={<Homescreen/>}/>
            
          <Route path="/home" element={<Homescreen />}/>
          <Route path="/event" element={<EditingFlag/>}/>
          <Route path="/date" element={<ViewingFlag />}/>

        </Routes>
      </HashRouter>
    </>
  )
}

export default App
