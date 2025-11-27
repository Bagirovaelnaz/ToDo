"use client";
import React, { useEffect, useState } from "react";
import ToDoItem from "../components/ToDoItem";

export default function ToDo() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((response) => response.json())
      .then((data) => setData(data));
  }),
    [];

  const addTodo = async () => {
    setData([
      ...data,
      { id: data.length + 1, title: newTodo, completed: false },
      setNewTodo(""),
    ]);
  };
  const [newTodo, setNewTodo] = useState("");
  return (
    <div className="todo">
      <h1>To Do List</h1>

      <input
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
      ></input>
      <button className="button-7" onClick={addTodo}>
        Add To Do
      </button>
      {data.map((todo) => (
        <ToDoItem todo={todo} key={todo?.id} />
      ))}
    </div>
  );
}
