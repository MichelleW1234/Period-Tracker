import {HashRouter, Routes, Route} from "react-router-dom";

import Homescreen from "./components/Homescreen.jsx";
import EditingFlag from "./components/EditingFlag.jsx";

import ScrollToTop from "./ScrollToTop.jsx";

import './App.css';

function App() {

  return (
    <>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route index element={<Homescreen/>}/>
          <Route path="/home" element={<Homescreen />}/>
          <Route path="/event" element={<EditingFlag/>}/>
        </Routes>
      </HashRouter>
    </>
  )
}

export default App
