import React, { useState } from 'react';
import { useWorkouts } from './WorkoutContext';
import '../styles/WorkoutDetail.css';

const WorkoutDetail = ({ workout, onBack }) => {
  const { programs, addWorkoutToProgram } = useWorkouts(); // Destructure programs
  const [notes, setNotes] = useState('');
  const [selectedProgramId, setSelectedProgramId] = useState(null);

  const handleAddToProgram = () => {
    if (selectedProgramId) {
      // Add workout to the selected program
      addWorkoutToProgram(selectedProgramId, {
        ...workout,
        notes,
        categoryId: workout.categoryId,
        categoryName: workout.categoryName,
      });
      onBack(); // Go back to the workouts list
    } else {
      alert('Please select a program to add the workout.');
    }
  };

  return (
    <div className="workout-detail">
      <h2>{workout.name}</h2>
      <img src={workout.image} alt={workout.name} className="workout-detail-image" />
      <p>Detailed information about the workout</p>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Add your workout notes here..."
        className="workout-notes"
      />

      <div className="program-selection">
        <select className="select-options"
          value={selectedProgramId || ''}
          onChange={(e) => setSelectedProgramId(Number(e.target.value))}
        >
          <option value="">Select a program</option>
          {programs.map((program) => (
            <option key={program.id} value={program.id}>
              {program.name}
            </option>
          ))}
        </select>
      </div>

      <div className="workout-detail-actions">
        <button onClick={onBack}>Back to Workouts</button>
        <button onClick={handleAddToProgram}>Add to Program</button>
      </div>
    </div>
  );
};

export default WorkoutDetail;