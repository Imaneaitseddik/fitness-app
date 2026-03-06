import React from 'react';
import '../styles/WorkoutList.css';

const WorkoutList = ({ category, onWorkoutSelect, searchTerm = '' }) => {
  const workouts = [
    { id: 1, name: 'Push-ups', categoryId: 1, image: '/images/push-ups.webp' },
    { id: 2, name: 'Squats', categoryId: 2, image: '/images/squats.jpg' },
    { id: 3, name: 'Plank', categoryId: 3, image: '/images/plank.jpg' },
  ]
    .filter((workout) => workout.categoryId === category.id)
    .filter((workout) =>
      workout.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="workout-list">
      <h2>{category.name} Workouts</h2>
      <div className="workout-grid">
        {workouts.map((workout) => (
          <div
            key={workout.id}
            className="workout-item"
            onClick={() => onWorkoutSelect(workout)}
          >
            <img
              src={workout.image}
              alt={workout.name}
              className="workout-image"
            />
            <p className="workout-name">{workout.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkoutList;