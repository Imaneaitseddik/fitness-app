import React, { useState } from 'react';
import '../styles/Header.css';
import { CgProfile } from "react-icons/cg";

const Header = ({ onHomeClick, onProgramsClick }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false); // State to toggle profile dropdown

  const handleProfileClick = () => {
    setIsProfileOpen((prev) => !prev); // Toggle dropdown
  };

  return (
    <header className="header">
      <div className="logo">Workout Tracker</div>
      <nav>
        <button onClick={onHomeClick}>Home</button>
        <button onClick={onProgramsClick}>Programs</button> {/* Programs button */}
        <div className="profile-icon" onClick={handleProfileClick}>
        <CgProfile /> {/* Profile icon */}
          {isProfileOpen && (
            <div className="profile-dropdown">
              <button onClick={onProgramsClick}>Programs</button> {/* Programs button */}
              <button onClick={() => alert('Disconnect')}>Disconnect</button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;