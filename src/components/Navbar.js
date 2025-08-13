import React from 'react';
import './css/Navbar.css'; 
import logo from './Assets/logobg.png';
import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
    <div>
      <nav className="navbar">
        <ul className="nav-list">
        <li className="nav-log">
            <img alt="logo" className='nav-logo' src={logo} />
          </li>
          <li className="nav-item">Tattoo Artists</li>
          <li className="nav-item">Tattos</li>
          <li className="nav-item">Artist Finder</li>
          <li className="nav-item"><Link to="/UserCard">Guides</Link></li>
          <li className="nav-item nav-right">For Tattooers</li>
          <li className="nav-avatar">
            <img alt="avatar" />
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
