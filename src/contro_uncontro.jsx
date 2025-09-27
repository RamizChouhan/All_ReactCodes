import { useRef, useState } from "react"

//its is my controlled state component
export  function ControlledForm(){
    const [inputvalue , setinputvalue] = useState("")

 const handleSubmit=(event)=>{
    event.preventDefault();
    alert("input value :"+inputvalue)
 }

    return(
        <div>
            <form onSubmit={handleSubmit}>
             <input type="text" placeholder="this is controlled " value={inputvalue} onChange={(event)=>setinputvalue(event.target.value)} />
             <button type="submit">Submit</button>
            </form>
        </div>
    )
}

//this is my uncontrolled component
export function UncontrolledForm(){
    const inputvalue  = useRef()

    const handleSubmit = (event) =>{
       event.preventDefault();
       alert("input value :"+inputvalue.current.value)
    }

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="this is uncontrolled " ref={inputvalue}/>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

