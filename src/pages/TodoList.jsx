import { useEffect,useState } from "react";
import {Link}from "react-router-dom";
import { getTodos } from "../api/todoService";
const TodoList=()=>{
    const[todos,setTodos]=useState([]);
    const[loading,setLoading]=useState(true);
    useEffect(()=>{
        getTodos()
        .then((response)=>{
            setTodos(response.data);
            setLoading(false);
        })
        .catch((error)=>{
            console.error(error);
            setLoading(false);
        });
    },[]);
    if(loading)return<h3>Loading todos...</h3>
    return(
        <div>
            <h2>Todo List</h2>
            {todos.map((todo)=>(
                <div key={todo.id}style={{border:"1px solid #ccc",margin:"8px",padding:"8px"}}>
                    <p><strong>Title:</strong>{todo.title}</p>
                    <p>Status:{todo.completed?"Completed✅️":"Pending❌"}</p>
                    <Link to={`/todo/${todo.id}`}>View Details</Link>
                    </div>

            ))}
        </div>
    );
};
export default TodoList;