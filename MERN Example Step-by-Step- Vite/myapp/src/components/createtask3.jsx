import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './navbar';

export default function CreateTask() {
  const [activity, setOnChangeActivity] = useState(``);
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    const activityvar = { activity: activity };

    axios
      .post('http://localhost:3000/api/tasks/add', activityvar)
      .then(() => {
        navigate('/');
      });
  };

  return (
    <div className="App">
      <Navbar />
      <div className="content-container">
        <div className="page-header">
          <h3>➕ Create New Task</h3>
        </div>
        <div className="card">
          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label>New Task: </label>
              <input
                type="text"
                required
                className="form-control"
                name="testactivity"
                value={activity}
                onChange={(e) => setOnChangeActivity(e.target.value)}
                placeholder="Enter your task here..."
              />
            </div>
            <div className="form-group">
              <button type="submit" className="btn btn-primary">
                ✅ Create Task
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
