import { Link } from "react-router"
export function UserList() {
    const userData = [
        { id: 1, name: "Ramiz" },
        { id: 2, name: "Raj" },
        { id: 3, name: "Rahul" },
        { id: 4, name: "karan" },
        { id: 5, name: "Arjun" },
        { id: 6, name: "kalu" },
    ]
    return (
        <div style={{marginLeft:"20px"}}>
            <h1>User List Page</h1>
            {
                userData.map((item,index) => (
                    <div>
                        <Link to={"/Users/"+item.id} key={"index"}>{item.name}</Link>
                    </div>
                ))
            }

              <h1>User List Page With In URL </h1>
            {
                userData.map((item,inding) => (
                    <div>
                        <Link to={"/Users/"+item.id+"/"+item.name} key={"inding"}>{item.name}</Link>
                    </div>
                ))
            }
            
        </div>
    )
}