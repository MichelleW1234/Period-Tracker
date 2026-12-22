import {HashRouter} from "react-router-dom";

import UniversalPage from "./components/UniversalPage.jsx";
import ScrollToTop from "./ScrollToTop.jsx";

import './App.css';

function App() {

  return (

    <HashRouter>
      <UniversalPage/>
      <ScrollToTop />
    </HashRouter>

  )
}

export default App
