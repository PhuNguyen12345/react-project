import { useState } from "react"

function TodoItem({todo: {taskName}}) {
    const [isCompleted, setIsCompleted] = useState(false);  

    return(
        <>
        <h1 style={{textDecoration: isCompleted? 'line-through' : 'none'}}>
            {taskName}
        </h1>
        <button onClick={() => setIsCompleted(!isCompleted)}>Toggle</button>
        </>
    ); 
}

export default TodoItem