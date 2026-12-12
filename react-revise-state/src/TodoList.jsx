import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';


export default function TodoList() {
    let [todos, setTodos] = useState([{task: "Learn React", id: uuidv4()}]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        setTodos([...todos, {task: newTodo, id: uuidv4()}]);
        setNewTodo("");
    };
    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };

    function deleteTask(id) {
        setTodos(todos.filter((todo) => todo.id !== id));
    }

    return (
        <div>
            <h2>Todo List</h2>
            <input type="text" placeholder='Add a new task' value={newTodo} onChange={updateTodoValue} />
            <br></br>
            <br></br>
            <button onClick={addNewTask}>Add Task</button>
            <br></br>
            <br></br>
            <hr /> 
            <h4>Task Todo</h4>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span>{todo.task}</span>
                        &nbsp;&nbsp;
                        <button onClick={() => deleteTask(todo.id)}>Delete</button>
                        <br></br>
                        </li>

                ))}
            </ul>
            
        </div>
    )
}