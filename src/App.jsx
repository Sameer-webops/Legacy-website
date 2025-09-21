import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import FeaturePanel from './components/FeaturePanel';
import DetailsPage from './components/DetailsPage';
import Introsection from './components/introsection';
import BackgroundVideo from "./components/BackgroundVideo";


function App() {
  return (
    
    <Router>
      <div className="App">
  
       
        <Introsection />
        <Routes>
          <Route path="/" element={<FeaturePanel />} />
          <Route path="/details/:id" element={<DetailsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
