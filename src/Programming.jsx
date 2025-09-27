import {Link, NavLink, Outlet } from "react-router";


export function ProgramRoute(){
    return(
        <div className="Programming" style={{textAlign:"center"}}>
            <h1>Programming Page</h1>
            <h3><Link to="/array">Go Back To Home Page</Link></h3>
            <NavLink className="link" to="">Python</NavLink>
            <NavLink className="link" to="Java">Java</NavLink>
            <NavLink className="link" to="Js">JavaScript</NavLink>
            <Outlet />
        </div>
    )
}