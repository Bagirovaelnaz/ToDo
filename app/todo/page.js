"use client";
import React, { useEffect, useState } from "react";
import ToDoItem from "../components/ToDoItem";

export default function ToDo() {
  const [data, setData] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  // **GET: todos**
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=30")
      .then((res) => res.json())
      .then((todos) => setData(todos))
      .catch((err) => console.error(err));

  }, []);

  // **POST: yeni item**
  const addTodo = async () => {
    if (!newTodo.trim()) return;

    const newItem = {
      title: newTodo,
      completed: false,
    };

    const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
      method: "POST",
      body: JSON.stringify(newItem),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const createdTodo = await res.json();
    console.log("API POST RESPONSE:", createdTodo);

    // **local state-ə əlavə edirik**
    setData((prev) => [...prev, { ...createdTodo, id: Date.now() }]);

    setNewTodo("");
  };

  // **DELETE**
  const deleteItem = async (id) => {
    await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "DELETE",
    });

    setData((prev) => prev.filter((todo) => todo.id !== id));
  };

  // **EDIT**
  const editItem = async (id, newTitle) => {
    await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "PUT",
      body: JSON.stringify({
        title: newTitle,
        completed: false,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    setData((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, title: newTitle } : todo
      )
    );
  };

  return (
    <div className="todo">
      <h1>To Do List</h1>
      <input
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
      />

      <button className="button-7" onClick={addTodo}>
        Add To Do
      </button>

      {data.map((todo) => (
        <ToDoItem
          key={todo.id}
          todo={todo}
          deleteItem={deleteItem}
          editItem={editItem}
        />
      ))}
    </div>
  );
}
