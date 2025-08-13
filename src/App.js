import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Home from './components/Home';
import Navbar from './components/Navbar';
import UserCard from './components/Conceptdemo/UserCard';

const App = () => {
  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/UserCard" element={<UserCard name="Karthikeya" role="Frontend Developer" />} />
        </Routes>  
      </Router> 
    </div>
  );
};

export default App;
