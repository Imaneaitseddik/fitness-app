import React, { createContext, useState, useContext } from 'react';

const WorkoutContext = createContext();

export const WorkoutProvider = ({ children }) => {
  const [savedWorkouts, setSavedWorkouts] = useState([]); // List of saved workouts
  const [programs, setPrograms] = useState([]); // List of programs

  // Add a workout to the saved list
  const addWorkout = (workout) => {
    setSavedWorkouts((prev) => [
      ...prev,
      {
        ...workout,
        id: Date.now(), // Add a unique ID
      },
    ]);
  };

  // Add a new program
  const addProgram = (name) => {
    const newProgram = {
      id: Date.now(), // Add a unique ID
      name: name, // Program name
      categories: [], // Initialize with empty categories
    };
    setPrograms((prev) => [...prev, newProgram]);
  };

  // Add a workout to a program
  const addWorkoutToProgram = (programId, workout) => {
    setPrograms((prev) =>
      prev.map((program) => {
        if (program.id === programId) {
          // Check if the category already exists
          const categoryIndex = program.categories.findIndex(
            (cat) => cat.id === workout.categoryId
          );
          if (categoryIndex !== -1) {
            // Add the workout to the existing category
            return {
              ...program,
              categories: program.categories.map((category, index) =>
                index === categoryIndex
                  ? {
                      ...category,
                      workouts: [...category.workouts, workout], // Add the workout
                    }
                  : category
              ),
            };
          } else {
            // Create a new category and add the workout
            return {
              ...program,
              categories: [
                ...program.categories,
                {
                  id: workout.categoryId,
                  name: workout.categoryName,
                  workouts: [workout], // Add the workout
                },
              ],
            };
          }
        }
        return program;
      })
    );
  };

  // Delete a program
  const deleteProgram = (programId) => {
    setPrograms((prev) => prev.filter((program) => program.id !== programId));
  };

  // Delete a workout from a program
  const deleteWorkoutFromProgram = (programId, workoutId) => {
    setPrograms((prev) =>
      prev.map((program) => {
        if (program.id === programId) {
          return {
            ...program,
            categories: program.categories.map((category) => ({
              ...category,
              workouts: category.workouts.filter((workout) => workout.id !== workoutId),
            })),
          };
        }
        return program;
      })
    );
  };

  return (
    <WorkoutContext.Provider
      value={{
        savedWorkouts,
        addWorkout,
        programs,
        addProgram,
        addWorkoutToProgram,
        deleteProgram,
        deleteWorkoutFromProgram,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
};

export const useWorkouts = () => useContext(WorkoutContext);