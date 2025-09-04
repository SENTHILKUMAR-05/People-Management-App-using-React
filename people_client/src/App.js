// Step 1: Imports
import React, { useEffect, useState } from 'react';
import axios from "axios";

// Step 2: Backend API URL
const API = "http://localhost:4000";

// Step 3: App Component
const App = () => {
  // State variable to store the values
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({ name: "", age: "" });

  // Function to load data from backend
  async function load() {
    try {
      const res = await axios.get(`${API}/`);
      setPeople(res.data);
    } catch (err) {
      console.error("Error fetching people:", err);
      alert("Failed to load people. Please check your backend.");
    }
  }

  // Load people on component mount
  useEffect(() => {
    load();
  }, []);

  // Function to add a person
  async function addPerson(e) {
    e.preventDefault();

    // Validation
    if (!form.name || !form.age) {
      return alert("Enter Name & Age");
    }

    try {
      const res = await axios.post(`${API}/`, {
        name: form.name,
        age: Number(form.age),
      });

      setPeople([...people, res.data]);
      setForm({ name: "", age: "" }); // Reset form
    } catch (err) {
      console.error("Error adding person:", err);
      alert("Failed to add person. Please try again.");
    }
  }

  // Step 5: Render
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 520, margin: 'auto' }}>
      <h1>List of People</h1>

      <form onSubmit={addPerson}>
        <input
          type="text"
          placeholder="Enter Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={form.age}
          onChange={e => setForm({ ...form, age: e.target.value })}
          required
        />

        <button type="submit">Add User</button>
      </form>

      {people.length === 0 ? (
        <p>No People Found.</p>
      ) : (
        <ul>
          {people.map(p => (
            <li key={p._id}>
              <strong>{p.name}</strong> - age {p.age}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default App;
