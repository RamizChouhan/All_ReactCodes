import { useState } from "react";

function AddUser ({setuser}){
 
    return(
        <div>
            <h1>Add User</h1>
            <input type="text"  placeholder="Enter user name" onChange={(event)=>setuser(event.target.value)}/>
            <hr />
        </div>
    )
}

export default AddUser;