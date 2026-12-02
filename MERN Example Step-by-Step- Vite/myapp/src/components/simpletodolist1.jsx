const Todo = (props) => (
  <tr className="d-flex">
    <td className="col-10" style={{ fontSize: '1.1rem', color: '#2d3748' }}>{props.todo}</td>
    <td className="col-2" style={{ textAlign: 'right' }}>
      <button className="btn btn-danger btn-sm">🗑️ Delete</button>
    </td>
  </tr>
);

export default function SimpleTodosList() {
  const todos = [
    { activity: 'a', _id: '1' },
    { activity: 'b', _id: '2' },
    { activity: 'c', _id: '3' },
    { activity: 'd', _id: '4' },
    { activity: 'e', _id: '5' },
  ];

  return (
    <div className="App">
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
                return <Todo todo={todo.activity} key={todo._id} />;
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}