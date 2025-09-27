import { useState } from "react"

export function DrivedState(){
const [users, setusers] = useState([]);
const [user, setuser] = useState("");

const handlusers = () =>{
    setusers([...users,user]);
    
}

const total = users.length;
const last  = users[users.length - 1];
const unique = [...new Set(users)].length;
    return(
        <div>
            <h2>Total User :{total}</h2>
            <h2>Last User : {last}</h2>
            <h2>Unique User :{unique}</h2>
            <input type="text" onChange={(event)=>setuser(event.target.value)} placeholder="Add New User" />
            <button onClick={handlusers}>Add User</button>
            {
                users.map((item,index)=>(
                    <h4 key={index}>{item}</h4>
                ))
            }
        </div>
    )
}