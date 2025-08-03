import React, { useContext, useState } from 'react'
import { TodoContext } from '../contexts/Todocontext'
function TodoItem({todo}) {
const {todos,add,update,deleteTodo,toggleComplete}=useContext(TodoContext);

const [isEditable,setIsEditable]=useState(false)
const [updateTodo,setUpdateTodo]=useState(todo.TodoDes)

const editTodo=()=>{
  update(todo.id,updateTodo)
  setIsEditable(false)
}

  return (
    <>
    <div className={`flex ${todo.complete? "bg-green-300 ":"bg-gray-100"} w-[70%] h-[100%] p-2 justify-between items-center`} >
    <div className='flex gap-x-5'> 
       <input type="checkbox" 
       checked={todo.complete}
       className='cursor-pointer flex'
       onChange={()=>toggleComplete(todo.id)}
       />

<input
              type="text"
              className={`border outline-none w-[50%] bg-transparent rounded-lg  ${
                  isEditable ? "border-black/10 px-2" : "border-transparent"
              } ${todo.complete ? "line-through" : ""}`}
              value={updateTodo}
              onChange={(e) => setUpdateTodo(e.target.value)}
              readOnly={!isEditable}
          />
</div>
<div className='w-[30%] h-[100%] gap-x-3 flex justify-center items-center'> 
          <button className='bg-gray-400 w-[20%] h-[70%]'
          onClick={()=>{
            if(todo.complete)return
            if(isEditable){
editTodo();
            }
            else{
                setIsEditable((prev)=>!prev)
            }
            
            
          }}  > 
          
            {isEditable ? "📁" : "✏️"}
          </button>

<button className='bg-gray-400 w-[20%] h-[70%]' onClick={()=>{
  deleteTodo(todo.id);
}}>❌ </button>
          </div>
</div>
       
    
    </>
  )
}

export default TodoItem