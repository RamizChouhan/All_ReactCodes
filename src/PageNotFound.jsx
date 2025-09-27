import { Link } from "react-router"
export function PageError(){
    return(
        <div style={{width:"100%",textAlign:"center"}}>
            <h2 style={{color:"Red",fontSize:"30px"}}>Error !</h2>
            <div>
               <Link to="/array">Back To Home Pag</Link>
            </div>
            
            <img style={{width:"50%"}} src="https://i0.wp.com/learn.onemonth.com/wp-content/uploads/2017/08/1-10.png?fit=845%2C503&ssl=1" alt="" />
        </div>
    )
}