import { useState } from "react";

function TodoApp(){
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState([]);

    const addTodo = ()=>{
        if(task !== ""){
            setTodos([...todos, task]);
            setTask("");
        }
    }
    const deleteTodo = (index) =>{
        const newTodos = todos.filter((_, i)=> i !== index);
        setTodos(newTodos)
    };
    return(
        <div>
            <h2>ToDo App</h2>
            <input type="text"
            placeholder="Enter task"
            value={task}
            onChange={(e)=>setTask(e.target.value)} />
            <button onClick={addTodo}>Add</button>
            <ul>
                {todos.map((todo, index)=>(
                    <li key={index}>{todo}
                    <button onClick={()=>deleteTodo(index)}>Delete</button></li>
                ))}
            </ul>
        </div>
    )


}
export default TodoApp;