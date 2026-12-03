import {HashRouter} from "react-router-dom";
import {useEffect} from "react";

import UniversalPage from "./components/UniversalPage.jsx";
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

    <HashRouter>
      <UniversalPage/>
      <ScrollToTop />
    </HashRouter>

  )
}

export default App
