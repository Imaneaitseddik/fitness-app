import React from 'react';
import '../styles/Home.css';

const Home = ({ navigateToCategories }) => {
  return (
    <div className="home">
      <h1>Welcome to Workout Tracker</h1>
      <p>Track and manage your workout routines easily!</p>
      <button onClick={navigateToCategories}>
        Explore Workout Categories
      </button>
    </div>
  );
};

export default Home;