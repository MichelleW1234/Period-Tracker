import {HashRouter, Routes, Route} from "react-router-dom";

import Homescreen from "./components/Homescreen.jsx";

import './App.css';

function App() {

  return (
    <>
      <HashRouter>
        <Routes>
          <Route index element={<Homescreen/>}/>
            
          <Route path="/home" element={<Homescreen />}/>

        </Routes>
      </HashRouter>
    </>
  )
}

export default App
