import React, { useState } from 'react';
import { useWorkouts } from './WorkoutContext';
import '../styles/Programs.css';

const Programs = () => {
  const { programs, addProgram, deleteProgram, deleteWorkoutFromProgram } = useWorkouts();
  const [newProgramName, setNewProgramName] = useState('');
  const [expandedProgramId, setExpandedProgramId] = useState(null);

  const handleCreateProgram = () => {
    if (newProgramName.trim()) {
      addProgram(newProgramName); // Add the new program
      setNewProgramName(''); // Clear the input
    }
  };

  const handleToggleWorkouts = (programId) => {
    setExpandedProgramId((prev) => (prev === programId ? null : programId));
  };

  const handleDeleteProgram = (programId) => {
    deleteProgram(programId); // Delete the program
  };

  const handleDeleteWorkout = (programId, workoutId) => {
    deleteWorkoutFromProgram(programId, workoutId); // Delete the workout
  };

  return (
    <div className="programs">
      <h2>My Programs</h2>

      {/* Create a new program */}
      <div className="create-program">
        <input
          type="text"
          value={newProgramName}
          onChange={(e) => setNewProgramName(e.target.value)}
          placeholder="Enter program name"
        />
        <button onClick={handleCreateProgram}>Create Program</button>
      </div>

      {/* List of programs */}
      <div className="program-list">
        {programs.map((program) => (
          <div key={program.id} className="program-item">
            <div className="program-header">
              <h4>{program.name}</h4>
              <div className="program-actions">
                <button onClick={() => handleToggleWorkouts(program.id)}>
                  {expandedProgramId === program.id ? 'Hide Workouts' : 'Show Workouts'}
                </button>
                <button className="program-delete" onClick={() => handleDeleteProgram(program.id)}>Delete Program</button>
              </div>
            </div>
            {expandedProgramId === program.id && (
              <div className="workouts-list">
                {program.categories.map((category) => (
                  <div key={category.id} className="category">
                    <h4>{category.name}</h4>
                    {category.workouts.map((workout) => (
                      <div key={workout.id} className="workout">
                        <p>
                          <strong>{workout.name}</strong>
                          {workout.notes && <span> - {workout.notes}</span>} {/* Display notes */}
                        </p>
                        <button onClick={() => handleDeleteWorkout(program.id, workout.id)}>
                          Delete Workout
                        </button>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Programs;