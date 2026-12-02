import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './navbar';


const Todo = (props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(props.todo);

  const handleSave = () => {
    if (editValue.trim()) {
      props.updateTodo(props.keyt, editValue);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditValue(props.todo);
    setIsEditing(false);
  };

  return (
    <tr className="d-flex">
      <td className="col-10" style={{ fontSize: '1.1rem', color: '#2d3748' }}>
        {isEditing ? (
          <input
            type="text"
            className="form-control"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') handleCancel();
            }}
            autoFocus
          />
        ) : (
          props.todo
        )}
      </td>
      <td className="col-2" style={{ textAlign: 'right' }}>
        {isEditing ? (
          <>
            <button className="btn btn-success btn-sm" onClick={handleSave}>
              ✓
            </button>
            {'  '}
            <button className="btn btn-secondary btn-sm" onClick={handleCancel}>
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              className="btn btn-warning btn-sm"
              onClick={() => setIsEditing(true)}
            >
              ✏️ Edit
            </button>
            {'  '}
            <button
              className="btn btn-danger btn-sm"
              onClick={() => {
                props.deleteTodo(props.keyt);
              }}
            >
              🗑️ Delete
            </button>
          </>
        )}
      </td>
    </tr>
  );
};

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

  const updateTodo = (id, newActivity) => {
    axios
      .put(`http://localhost:3000/api/tasks/update/${id}`, { activity: newActivity })
      .then((response) => {
        console.log(response.data);
        // Update the local state to reflect the change immediately
        setTodoList(
          todos.map((todo) =>
            todo._id === id ? { ...todo, activity: newActivity } : todo
          )
        );
      })
      .catch((error) => {
        console.log('Error updating task:', error);
      });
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
                    updateTodo={updateTodo}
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
