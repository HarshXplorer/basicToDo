import React from 'react'
import { useState } from 'react';
import { toast } from 'react-toastify';


const Read = (props) => {
    const todos = props.todos;
    const settodos = props.settodos;
    const DeleteHandler = (id) =>{
        const filteredtodo = todos.filter((todo)=>todo.id !=id)
        settodos(filteredtodo)
        toast.error("Todo delted")
    }
    const rendertodos = todos.map(todo => {
        return(
    <li className='mb-2 flex  justify-between  items-center p-3 bg-gray-900 rounded' key={todo.id}>
        <span className='text-xl font-thin'>{todo.title} </span>
        <button
        className='text-sm font-thin text-red-400' 
        onClick={()=>DeleteHandler(todo.id)}>Delete</button>
    </li>
    )
    })
  return (
    <div className='w-[40%] p-10'>
      
      <h1 className='mb-10 text-5xl font-thin'> <span className='text-orange-600'>Pending</span><br />
         Todos</h1>
      <ol>{rendertodos} </ol>
    </div>
  )
}

export default Read