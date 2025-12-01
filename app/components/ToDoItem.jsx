"use client";
import React from "react";

const ToDoItem = ({ todo, deleteItem, editItem }) => {
  const [editText, setEditText] = React.useState(todo.text);
  const [completed, setCompleted] = React.useState(todo.completed);

  const toggleCompleted = async () => {
    const res = await fetch("/api/todos", {
      method: "PATCH",
      body: JSON.stringify({ id: todo.id }),
      headers: { "Content-Type": "application/json" },
    });
    if (res.ok) setCompleted(!completed);
  };

  const saveEdit = async () => {
    await editItem(todo.id, editText);
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <input
        type="checkbox"
        checked={completed}
        onChange={toggleCompleted}
        style={{ width: "20px", height: "20px" }}
      />
      <p style={{ margin: 0 }}>{todo.text}</p>
      <input
        type="text"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
      />
      <button className="button-8" onClick={() => deleteItem(todo.id)}>
        Delete
      </button>
      <button className="button-8" onClick={saveEdit}>
        Edit
      </button>
    </div>
  );
};

export default ToDoItem;
