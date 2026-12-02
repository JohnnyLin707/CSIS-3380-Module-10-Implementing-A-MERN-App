import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './navbar';

export default function CreateTask() {
  const id = window.location.toString().split('/')[
    window.location.toString().split('/').length - 1
  ];

  const [activity, setOnChangeActivity] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/tasks/${id}`)
      .then((response) => {
        setOnChangeActivity(response.data.activity);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  const onSubmit = (e) => {
    e.preventDefault();
    const activityvar = { activity: activity };
    console.log(activityvar);

    console.log(`http://localhost:3000/api/tasks/update/${id}`);
    // console.log(e)

    axios
      .put(`http://localhost:3000/api/tasks/update/${id}`, activityvar)
      .then(() => {
        window.location = '/';
      });
  };

  return (
    <div className="App">
      <Navbar />
      <div className="content-container">
        <div className="page-header">
          <h3>✏️ Edit Task</h3>
        </div>
        <div className="card">
          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label>Task: </label>
              <input
                type="text"
                required
                className="form-control"
                name="testactivity"
                value={activity}
                onChange={(e) => setOnChangeActivity(e.target.value)}
                placeholder="Update your task..."
              />
            </div>
            <div className="form-group">
              <button type="submit" className="btn btn-primary">
                🔄 Update Task
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
