import { useEffect, useState } from "react";
import WorkoutForm from "./WorkoutForm";
import Reminder from "./Reminder";
import useWindowSize from "../hooks/useWindowSize";
import { usePreferences } from "../context/PreferencesContext";

export default function TrackerDashboard() {
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem("fitness-data");
    return saved ? JSON.parse(saved) : [];
  });

  const { width } = useWindowSize();
  const { theme, toggleTheme, units, toggleUnits } = usePreferences();

  // auto-save progress
  useEffect(() => {
    localStorage.setItem("fitness-data", JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = (workout) => {
    setWorkouts((w) => [workout, ...w]);
  };

  const totalSteps = workouts.reduce((sum, w) => sum + Number(w.steps || 0), 0);
  const totalCalories = workouts.reduce((sum, w) => sum + Number(w.calories || 0), 0);

  return (
    <div className="dashboard">
      <Reminder />
      <div className="header">
        <h1>🏋️ Fitness Tracker</h1>
        <div className="row">
          <button className="btn" onClick={toggleTheme}>Theme: {theme}</button>
          <button className="btn" onClick={toggleUnits}>Units: {units}</button>
        </div>
      </div>

      <WorkoutForm onAddWorkout={addWorkout} />

      <div className={width < 600 ? "mobile-layout" : "desktop-layout"}>
        <div className="card">
          <h3>Total Steps</h3>
          <p>{totalSteps.toLocaleString()} {units === "metric" ? "steps" : "steps"}</p>
        </div>
        <div className="card">
          <h3>Total Calories</h3>
          <p>{totalCalories} kcal</p>
        </div>
      </div>

      <div className="card">
        <h3>Workout History</h3>
        {workouts.length === 0 && <p>No workouts logged yet.</p>}
        <ul>
          {workouts.map((w) => (
            <li key={w.id}>
              {w.exercise || "General"} – {w.steps || 0} steps, {w.calories || 0} cal
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
