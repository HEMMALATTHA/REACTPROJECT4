import { useState } from "react";

export default function WorkoutForm({ onAddWorkout }) {
  const [form, setForm] = useState({ steps: "", calories: "", exercise: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.steps && !form.calories && !form.exercise) return;
    onAddWorkout({ ...form, id: Date.now() });
    setForm({ steps: "", calories: "", exercise: "" });
  };

  return (
    <form className="card" onSubmit={submit}>
      <h3>Log Workout</h3>
      <input name="steps" placeholder="Steps" value={form.steps} onChange={handleChange} />
      <input name="calories" placeholder="Calories Burned" value={form.calories} onChange={handleChange} />
      <input name="exercise" placeholder="Exercise (e.g. Running)" value={form.exercise} onChange={handleChange} />
      <button className="btn primary" type="submit">Add</button>
    </form>
  );
}
