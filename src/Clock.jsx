import { useEffect, useState } from "react";

const Clock = ({colors , bgColors}) =>{
const [time,setTime] = useState(0);

useEffect(()=>{
    setInterval(()=>{
      setTime(new Date().toLocaleTimeString())
    },1000);
},[])
    return(
        <div>
            <h1
             style={{color:colors,background:bgColors,width:"200px" , padding:"10px",borderRadius:"10px"}}
            >{time}</h1>
        </div>
    )
}
export default Clock;