import React from 'react';
import { useParams } from 'react-router-dom'; // Import useParams to get the program ID from the URL
import { useWorkouts } from './WorkoutContext';
import '../styles/ManageProgram.css';

const ManageProgram = () => {
  const { programId } = useParams();
  const { programs } = useWorkouts();
  const program = programs.find((p) => p.id === parseInt(programId));

  if (!program) {
    return <div>Program not found.</div>;
  }

  return (
    <div className="manage-program">
      <h2>Manage Program: {program.name}</h2>
      <div className="categories">
        {program.categories.map((category) => (
          <div key={category.id} className="category">
            <h3>{category.name}</h3>
            <div className="workouts">
              {category.workouts.map((workout) => (
                <div key={workout.id} className="workout">
                  <p>{workout.name}</p>
                  {workout.notes && <p className="notes">{workout.notes}</p>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageProgram;