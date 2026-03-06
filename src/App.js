import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom'; // Remove BrowserRouter from here
import { WorkoutProvider } from './components/WorkoutContext';
import Header from './components/Header';
import Programs from './components/Programs';
import Footer from './components/Footer';
import Home from './components/Home';
import CategoryList from './components/CategoryList';
import WorkoutList from './components/WorkoutList';
import WorkoutDetail from './components/WorkoutDetail';
import MyWorkouts from './components/MyWorkouts';
import NotFound from './components/NotFound';
import { CgProfile } from "react-icons/cg";
import './App.css';
import './styles/Header.css';
import SearchBar from './components/SearchBar';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home navigateToCategories={() => setCurrentPage('categories')} />;
      case 'categories':
        return (
          <>
            <CategoryList
              onCategorySelect={(category) => setSelectedCategory(category)}
            />
            {selectedCategory && (
              <WorkoutList
                category={selectedCategory}
                onWorkoutSelect={(workout) => {
                  setSelectedWorkout(workout);
                  setCurrentPage('workout-detail');
                }}
              />
            )}
          </>
        );
      case 'workout-detail':
        return (
          <WorkoutDetail
            workout={selectedWorkout}
            onBack={() => setCurrentPage('categories')}
          />
        );
      case 'programs':
        return <Programs />;
      default:
        return <NotFound onBack={() => setCurrentPage('home')} />;
    }
  };

  return (
    <WorkoutProvider>
      <div className="app">
        <Header
          onHomeClick={() => {
            setCurrentPage('home');
            setSelectedCategory(null);
          }}
          onProgramsClick={() => setCurrentPage('programs')} // Pass onProgramsClick
        />
        <div className="main-content">{renderPage()}</div>
        <Footer />
      </div>
    </WorkoutProvider>
  );
};

export default App;