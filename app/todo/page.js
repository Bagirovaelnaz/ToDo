"use client";
import { useEffect, useState } from "react";
import ToDoItem from "../components/ToDoItem";


export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    fetch("/api/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    const res = await fetch("/api/todos", {
      method: "POST",
      body: JSON.stringify({ text: newTodo }),
      headers: { "Content-Type": "application/json" },
    });
    const todo = await res.json();
    setTodos((prev) => [...prev, todo]);
    setNewTodo("");
  };

  const deleteItem = async (id) => {
    await fetch("/api/todos", {
      method: "DELETE",
      body: JSON.stringify({ id }),
      headers: { "Content-Type": "application/json" },
    });
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editItem = async (id, newText) => {
    await fetch("/api/todos", {
      method: "PUT",
      body: JSON.stringify({ id, text: newText }),
      headers: { "Content-Type": "application/json" },
    });
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  return (
    <div className="todo">
      <h2>Todo List</h2>

      <div>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Yeni todo yaz"
        />
        <button onClick={addTodo} className="button-7">
          Əlavə et
        </button>
      </div>

      <div>
        {todos.map((todo) => (
          <ToDoItem
            key={todo.id}
            todo={todo}
            deleteItem={deleteItem}
            editItem={editItem}
          />
        ))}
      </div>
    </div>
  );
}
