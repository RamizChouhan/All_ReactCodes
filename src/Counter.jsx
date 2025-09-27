import { useState } from "react"

export default function Counter(){
    const [count , setCount] = useState(0);
    const [rCount , RsetCount] = useState(10);

    return(
        <div>
            <h1>Counting plus : {count}</h1>
            <h2 onClick={()=>{setCount(count + 1)}}>count plus</h2>

    <h1>Counting minus : {rCount}</h1>
        <h2 onClick={()=>{RsetCount(rCount - 1)}}>count minus</h2>
        </div>
    );
}

