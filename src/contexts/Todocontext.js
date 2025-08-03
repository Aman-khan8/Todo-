import { useContext ,createContext} from "react";

export const TodoContext=createContext({
    todos:[{
    id:1,
    TodoDes:"DSa Complete",
    complete:false,
}
] ,
add:()=>{},
update:(id,todoMes)=>{},
deleteTodo:(id)=>{},
toggleComplete:(id)=>{}
})

export const TodoProvider=TodoContext.Provider