import { useEffect, useState } from 'react'
import { TodoProvider} from './contexts/Todocontext'
import TodoItem from './component/TodoItem'

function App() {

  const [writtenTodo,setWrittenTodo]=useState("")
   const [todos,setArrTodos]=useState([])

 const add = () => {
  const newTodo = {
    id: Date.now(),
    TodoDes: writtenTodo,
    complete: false
  };

  setArrTodos((prev) => [...prev, newTodo]);
 
}

const update=(id,todo)=>{
 
      setArrTodos( (prev)=>prev.map((prevtodo)=>prevtodo.id===id ?{...prevtodo,TodoDes:todo}:prevtodo ));
};
 
const deleteTodo=(id)=>{
      setArrTodos((prev)=>prev.filter((prevtodo)=>prevtodo.id!==id))
}
const toggleComplete=(id)=>{
  setArrTodos((prev)=>prev.map((prevTodo)=>prevTodo.id===id?{...prevTodo,complete:!prevTodo.complete}:prevTodo))
}


useEffect(()=>{
const data=JSON.parse(localStorage.getItem("todos"))
if(data && data.length>0){
  setArrTodos(data)
}

},[])

useEffect(()=>{
  localStorage.setItem("todos",JSON.stringify(todos))
},[todos])
  return (
    <>
    <TodoProvider value={{todos,add,update,deleteTodo,toggleComplete}}> 
    <div className='bg-gray-950 w-[100vm]  min-h-screen flex justify-center items-center'>
      
      <div className='w-[80%] h-[100%] flex justify-center items-center'>
<div className=' w-[100%] h-[80%] '> 
        <div className='text-white text-4xl flex justify-center '><h1>Welcome to the TickTask</h1></div>
     <form
  className="mt-5 flex  w-[100%] h-[6%] justify-center items-center mb-3"
  onSubmit={(e) => {
    e.preventDefault();      
    add();
    setWrittenTodo("");     
  }}
>
  <input
    type="text"
    value={writtenTodo}
    onChange={(e) => setWrittenTodo(e.target.value)}
    placeholder="Enter Your Today's goal"
    className="h-[100%] w-[45%] p-3 bg-white border-0 rounded-l-2xl outline-none"
  />
  <button
    type="submit"
    className="w-[5%] h-[92%] bg-green-800 text-white rounded-r-2xl p-3 flex justify-center items-center"
  >
    Add
  </button>
</form>

         <div className="flex flex-wrap gap-y-3  "> 
  
       { todos.map((todo)=>(
    <div key={todo.id} className='w-full h-[50px]  flex justify-center items-center rounded-2xl'> 
         <TodoItem todo={todo}/>
         </div>))}
         </div>
      </div>
      
      </div>
     
    </div>
    </TodoProvider>
    </>
  )
}

export default App
