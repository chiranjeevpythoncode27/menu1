import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import MenuPage from "./menu";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<MenuPage/>} />              
       
        </Routes>
      </div>
    </Router>
  );
}

export default App;
