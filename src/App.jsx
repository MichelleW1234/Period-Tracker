import {HashRouter, Routes, Route} from "react-router-dom";
import {useEffect} from "react";

import Homescreen from "./components/Homescreen.jsx";
import EditingFlag from "./components/EditingFlag.jsx";
import Trashscreen from "./components/Trashscreen.jsx";

import ScrollToTop from "./ScrollToTop.jsx";

import './App.css';

function App() {

  // For removing focus off of buttons that are just pressed:
  useEffect(() => {

    const blurIfButton = (e) => {

      if (e.target instanceof HTMLButtonElement) {
          e.target.blur();
      }

    };

    document.addEventListener("mouseup", blurIfButton);
    document.addEventListener("keyup", blurIfButton);

    return () => {

      document.removeEventListener("mouseup", blurIfButton);
      document.removeEventListener("keyup", blurIfButton);

    };

  }, []);


  return (
    <>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route index element={<Homescreen/>}/>
          <Route path="/home" element={<Homescreen />}/>
          <Route path="/event" element={<EditingFlag/>}/>
          <Route path="/trash" element={<Trashscreen/>}/>
        </Routes>
      </HashRouter>
    </>
  )
}

export default App
