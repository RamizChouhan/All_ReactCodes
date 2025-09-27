import { useParams } from "react-router"
import { Link } from "react-router";

export function UserDetails() {
   const paramsData = useParams();
  
    return (
        <div style={{marginLeft:"20px"}}>
            <h1>User Details Page</h1>
            <h4>User ID : {paramsData.id}</h4>
            
            <h2><Link to="/Users">Back</Link></h2>
        
        </div>
    )
}