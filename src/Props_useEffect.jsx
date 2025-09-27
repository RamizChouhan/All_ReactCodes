import { useEffect } from "react";

const Counter =({PropsCount , PropsData})=>{

    // const handleCounter = () =>{
    //     console.log("HandleCounter call")
    // }
  
   //mounting phase only lifecycle
   
   useEffect(()=>{
             console.log("mounting phase only");
    },[]) 

    // const handleData = () =>{
    //     console.log("handleData Function called");
    // }

   //updating phase only lifecycle
    useEffect(()=>{
      console.log("updating phase only");
    },[PropsData]);
     
    //unmounting phase only lifecycle
    useEffect(()=>{
        return ()=>{
           console.log("Unmount phase only")
        }
    },[]);

    return(
        <div>
            <h1>Counter val {PropsCount}</h1>
            <h1>Data val {PropsData}</h1>
        </div>
    )
}
export default Counter;