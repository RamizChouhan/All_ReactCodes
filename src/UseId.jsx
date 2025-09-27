import { useId } from "react";

export function UseId(){
    const id = useId();

    return(
        <div>
            <form action="">
                <label htmlFor={`${id}-name`}>Enter Your Name</label>
                <input type="text" id={`${id}-name`} placeholder="user Name..." />
                <br /><br />
                <label htmlFor={`${id}-password`}>Enter Your Password</label>
                <input type="password" id={`${id}-password`} placeholder="user Password..." />
                <br /><br />
                <label htmlFor={`${id}-skill`}>Enter Your Skill</label>
                <input type="text" id={`${id}-skill`} placeholder="user Skill..." />
                <br /><br />
            
                <input type="checkbox" id={`${id}-item`} placeholder="item and Condition..." />
                  <label htmlFor={`${id}-item`}>item and condition.</label>  
            </form>
        </div>
    )
}