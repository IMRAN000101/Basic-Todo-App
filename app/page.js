"use client"
import React, { useState, useEffect } from 'react'

const page = () => {
  const [title, settitle] = useState("")
  const [desc, setdesc] = useState("")
  const [mainTask, setMainTask] = useState("")
  const submitHandler = (e) => {
    e.preventDefault()  //  bahut imp hai mamuu page reload hone se rokta haiii
    // console.log(title)
    // console.log(desc)

    setMainTask([...mainTask, { title, desc }])
    console.log(mainTask);
    settitle("");
    setdesc("");

  }

  const deleteHandler = (i) =>{
    let copytask = [...mainTask]
    copytask.splice(i,1)
    setMainTask(copytask)
  }

  let renderTask = <h2 className='font-bold text-xl'>No tasks available</h2>

  if(mainTask.length>0){
    renderTask = mainTask.map((t, i) => {
    return (
      <li key={i} className='flex items-center justify-between mb-8'>
      <div className='flex items-center justify-between w-2/3'>
          <h4 className='text-lg font-medium'>{t.title}</h4>
        <h5 className='text-sm font-medium'>{t.desc}</h5>
      </div>
        <button onClick={()=>{
          deleteHandler(i)
        }} className='bg-red-700 px-4 py-2 text-white rounded-md font-bold'>Delete</button>
      </li>
    );
  });
  };

  return (

    <>
      <h1 className='bg-black text-white text-3xl font-bold text-center p-5'>Imran's Todo List</h1>
      <form onSubmit={submitHandler}>
        <input type="text" className='border-zinc-900 text-black text-xl border-2 m-8 px-4 py-2' placeholder='Enter Title here' value={title} onChange={(e) => {
          settitle(e.target.value)
        }} />

        <input type="text" className='border-zinc-900 text-black text-xl border-2 m-8 px-4 py-2' placeholder='Enter Description here' value={desc} onChange={(e) => {
          setdesc(e.target.value)
        }} />

        <button className='font-bold text-xl text-white bg-black px-4 py-2 rounded-md'>Add task</button>

      </form>

      <div className='p-8 bg-slate-300'>
        <ul>
          {renderTask}
        </ul>
      </div>

    </>
  )
}

export default page
