import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './navbar';


const Todo = (props) => (
  <tr className="d-flex">
    <td className="col-10" style={{ fontSize: '1.1rem', color: '#2d3748' }}>{props.todo}</td>
    <td className="col-2" style={{ textAlign: 'right' }}>
      <button
        className="btn btn-danger btn-sm"
        onClick={() => {
          props.deleteTodo(props.keyt);
        }}
      >
        🗑️ Delete
      </button>
    </td>
  </tr>
);

export default function SimpleTodosList() {
  const [todos, setTodoList] = useState([]);
  useEffect(() => {
    axios
      .get('http://localhost:3000/api/tasks/')
      .then((response) => {
        setTodoList(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const deleteTodo = (id) => {
    axios
      .delete('http://localhost:3000/api/tasks/delete/' + id)
      .then((response) => {
        console.log(response.data);
      });

    setTodoList(todos.filter((el) => el._id !== id));
  };

  return (
    <div className="App">
      <Navbar />
      <div className="content-container">
        <div className="page-header">
          <h3>📋 My Todo List</h3>
        </div>
        <div className="card">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Activity</th>
              </tr>
            </thead>
            <tbody>
              {todos.map((todo) => {
                return (
                  <Todo
                    todo={todo.activity}
                    key={todo._id}
                    keyt={todo._id}
                    deleteTodo={deleteTodo}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
