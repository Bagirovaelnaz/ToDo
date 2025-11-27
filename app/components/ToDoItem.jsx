'use client'
import React from 'react'

const ToDoItem = ({todo}) => {
  
  return (
    <div style={{display:"flex", alignItems:"center", gap:"10px"}}>
      <input type="checkbox" defaultChecked={todo.completed} />
      <p>{todo.title}</p>
    </div>
  )
}

export default ToDoItem
