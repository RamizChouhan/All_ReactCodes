import { useReducer } from "react"

const emptyData = {
    name:'',
    password:'',
    email:'',
    city:'',
    address:''
}

const reducer = (data,action) => {
 return {...data,[action.type]:action.val}
}
export function UsedReducer() {
    const [state,dispatch]=useReducer(reducer,emptyData)
    
    return (
        <div>
            <h2>useReducer Hook In React</h2>
                <input type="text" name="name"    onChange={(event)=>dispatch({val:event.target.value,type:"name"})} placeholder="Enter Name"     className="border-2 solid border-black rounded pl-4" /><br /><br />
                <input type="text" name="password" onChange={(event)=>dispatch({val:event.target.value,type:"password"})} placeholder="Enter PassWord" className="border-2 solid border-black rounded pl-4" /><br /><br />
                <input type="text" name="email" onChange={(event)=>dispatch({val:event.target.value,type:"email"})}   placeholder="Enter Email"    className="border-2 solid border-black rounded pl-4" /><br /><br />
                <input type="text" name="city" onChange={(event)=>dispatch({val:event.target.value,type:"city"})}    placeholder="Enter City"     className="border-2 solid border-black rounded pl-4" /><br /><br />
                <input type="text" name="address" onChange={(event)=>dispatch({val:event.target.value,type:"address"})}  placeholder="Enter Address"  className="border-2 solid border-black rounded pl-4" /><br /><br />
                <button onClick={console.log(state)} className="bg-blue-400 p-2 ml-14 rounded font-bold disabled:opacity-40">Login</button>
               <ul>
                <li>Name:{state.name}</li>
                <li>password:{state.password}</li>
                <li>email:{state.email}</li>
                <li>city:{state.city}</li>
                <li>address:{state.address}</li>
               </ul>
            
        </div>
    )
}