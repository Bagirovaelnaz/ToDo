"use client";
import React from "react";

const ToDoItem = ({ todo, deleteItem, editItem, newTitle }) => {
  const [editText, setEditText] = React.useState(todo.title);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <input type="checkbox" defaultChecked={todo?.completed} />
      <p>{todo?.title}</p>
      <input
        type="text"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
      />
      <button className="button-8" onClick={() => deleteItem(todo.id)}>
        Delete
      </button>
      <button className="button-9" onClick={() => editItem(todo.id, editText)}>
        Edit
      </button>
    </div>
  );
};

export default ToDoItem;
