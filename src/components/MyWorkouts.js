import React from 'react';
import { useWorkouts } from './WorkoutContext';
import '../styles/MyWorkouts.css';

const MyWorkouts = ({ onBack }) => {
  const { savedWorkouts } = useWorkouts(); // Get saved workouts from context

  return (
    <div className="my-workouts">
      <h2>My Saved Workouts</h2>
      {savedWorkouts.length === 0 ? (
        <p>No workouts saved yet</p>
      ) : (
        <div className="workout-list">
          {savedWorkouts.map((workout) => (
            <div key={workout.id} className="workout-item">
              <h3>{workout.name}</h3>
              {workout.notes && <p className="workout-notes">{workout.notes}</p>}
            </div>
          ))}
        </div>
      )}
      <button onClick={onBack}>Back to Home</button>
    </div>
  );
};

export default MyWorkouts;