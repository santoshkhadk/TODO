import { useEffect, useState } from "react";
import API from "./api";
import "./style.css";

export default function Todos({ setAuth }) {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

 const updateTodoTitle = async (id) => {
  try {
    const res = await API.patch(
      `http://127.0.0.1:8000/api/todos/${id}/`,
      { title: editingTitle }
    );

    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? res.data : todo
      )
    );

    setEditingId(null);
    setEditingTitle("");
  } catch (err) {
    console.error("Title update failed", err.response?.data || err.message);
  }
};


  const fetchTodos = async () => {
    const res = await API.get("todos/");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const createTodo = async () => {
    if (!title.trim()) return;
    await API.post("todos/", { title });
    setTitle("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await API.delete(`todos/${id}/`);
    fetchTodos();
  };

  const logout = () => {
    localStorage.removeItem("token");
    setAuth(false);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <h2>My Todos</h2>
          <button className="logout" onClick={logout}>Logout</button>
        </div>

        <div className="add">
          <input
            placeholder="Add a todo..."
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <button onClick={createTodo}>Add</button>
        </div>

        <div className="list">
 

          {todos.map(todo => (
  <div key={todo.id}>
   
{editingId === todo.id ? (
  <input
    value={editingTitle}
    onChange={e => setEditingTitle(e.target.value)}
  />
) : (
  <span>{todo.title}</span>
)}

{editingId === todo.id ? (
  <button onClick={() => updateTodoTitle(todo.id)}>💾</button>
) : (
  <button
    onClick={() => {
      setEditingId(todo.id);
      setEditingTitle(todo.title);
    }}
  >
    ✏️
  </button>
)}
    <button onClick={() => deleteTodo(todo.id)}>❌</button>
  </div>
))}

        </div>
      </div>
    </div>
  );
}
