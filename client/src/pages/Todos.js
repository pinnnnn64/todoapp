import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import "./PageStyle.css";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const { user } = useAuth();

  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todos", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setTodos(res.data);
    } catch (err) {
      console.error("Gagal mengambil data todo:", err.message);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const res = await axios.post(
        "http://localhost:5000/api/todos",
        { text },
        {
          headers: { Authorization: `Bearer ${user.token}` },
        }
      );
      setTodos([...todos, res.data]);
      setText("");
    } catch (err) {
      console.error("Gagal menambah todo:", err.message);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Gagal menghapus todo:", err.message);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="page-container">
      <h2>Daftar Kegiatan</h2>
      <form onSubmit={addTodo} className="form-container">
        <input
          type="text"
          placeholder="Tambah kegiatan baru..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Tambah</button>
      </form>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo._id}>
            {todo.text}
            <button onClick={() => deleteTodo(todo._id)}>Hapus</button>
          </li>
        ))}
      </ul>
    </div>
  );
}