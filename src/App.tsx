import { useEffect, useMemo, useRef, useState } from "react"
import type { Tasklist } from "./types/task";
import "./index.css"


const STORAGE_KEY = "tasks";

function loadTasks(): Tasklist{
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Tasklist) : [];
  } catch {
    return [];
  }
}


function App() {
 const [tasks , setTasks] = useState<Tasklist>(loadTasks);
 const taskref = useRef<HTMLInputElement>(null); 
 const uncompleted= useMemo( ()=> tasks.filter((task)=>!task.completed).length,[tasks])
 
 const onclickhandle = () =>{
  if(!taskref.current) return;
  const task = taskref.current.value;
  if(!task) return;

setTasks((pre) => ([...pre , {id:pre.length + 1 ,completed :false , text:task}]))
  
 taskref.current.value = ""
 }

 const deletetask = (id :number)=>{
   setTasks((pre) =>(pre.filter((task) =>  task.id !==id )))
 }

 const handlekeyDown = (e:React.KeyboardEvent)=>{
  if(e.key == "Enter"){
     onclickhandle();
  }
 }

 const checkedtask  = (id :number)=>{
   setTasks((pre) =>(pre.map((task) =>(task.id == id ? {...task , completed : !task.completed  }:task))));
 }

 // local storage for data

 
 useEffect(()=>{
  localStorage.setItem(STORAGE_KEY,JSON.stringify(tasks));
 },[tasks])



 return (

    <div className="min-h-screen flex items-center justify-center">
    <div className=" max-w-md mx-auto flex gap-2 flex-col">

    <h1 className="text-2xl font-bold text-gray-700">Todo List</h1>
    <div className="w-full flex gap-2">
    <input onKeyDown={handlekeyDown} ref={taskref} className=" flex-1 border-gray-300 border-b-2 rounded-md px-2 py-1" type="text" placeholder="add new tasks"/>
    <button className="bg-gray-900 text-white py-1 rounded-md w-8 cursor-pointer hover:bg-gray-700 duration-200" onClick={onclickhandle}>+</button>
    </div>

   <div className="flex flex-col gap-2">
    {
      tasks.map((task )=>(
      <div key={task.id} className="border-1 rounded-md p-2 border-gray-200  flex justify-between ">
      <div className="flex gap-2 items-center"  onClick={()=>checkedtask(task.id)}>
      <input className="hover:border-red-500 border-1 cursor-pointer" type="checkbox" checked = {task.completed} readOnly/>
      <span className={task.completed ? "cursor-pointer line-through text-gray-400 select-none"
      : "cursor-pointer text-gray-800 select-none"}>{task.text}</span>
      </div>
      <button className=" hover:text-red-500 duration-200 cursor-pointer" onClick={ ()=>deletetask(task.id)}>x</button>
      </div>
      ))
    }
   </div>
   <div>remaining tasks : {uncompleted}</div>
   </div>
  </div>
  )
}

export default App
