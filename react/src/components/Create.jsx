import React from 'react'
import { useState } from 'react';
import {nanoid} from 'nanoid';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
const  Create = (props) => {
    const todos = props.todos;
    const settodos = props.settodos;

    const {register,
        handleSubmit,
        reset,
        formState:{errors},
    } = useForm();

    const SubmitHandler = (data) =>{
        data.isCompleted =false;
        data.id=nanoid()
        console.log(data)
        const copytodos = [...todos]
        copytodos.push(data)
        settodos(copytodos)    
       //settodos([...todos] , data)
       //settitle("")
       toast.success("Todo Created!");
       reset();
      }
      //console.log(errors)
  return (
    <div className=' w-[70%] p-10 mx-aut0'>
    <h1 className='mb-10 text-5xl font-thin'>Set <span className='text-red-400'>Reminder</span> for <br />Tasks</h1>
    <form onSubmit={handleSubmit(SubmitHandler)}>
      <input className='p-2 border-b w-full text-2xl font-thin outline-0'
        {...register("title",{required:"Title can't be Empty",})}
        type="text" placeholder='title' />
       <small className='font-thin text-red-400'>{errors?.title?.message }</small>
      <br />
      <br />
      
      <button className='mt-5 text-xl px-10 py-2 border rounded'>Create Todo</button>
    </form>
    </div>
  )
}

export default Create