

// export function Api(){
//     const [usersData,setUserData] = useState([]);
//   async function getUsersData(){
//     const url = "https://dummyjson.com/users";
//     let response = await fetch(url)
//     response = await response.json()
//     // console.log(response.users);
//     setUserData(response.users)
//    }

//    console.log(usersData);

//     useEffect(()=>{
//        getUsersData();
//     },[]);

//     return(
//         <>
//         <h1>Fetch data from api </h1>
//         <ul className="user-list">
//         <li><h2>First Name </h2></li>
//         <li><h2>Last Name</h2></li>
//         <li><h2>Age</h2></li>
//        </ul>  
//         {
//             usersData && usersData.map((user)=>(
//        <ul className="user-list">
//         <li>{user.firstName}</li>
//         <li>{user.lastName}</li>
//         <li>{user.age}</li>
//        </ul>         
                
//             ))
//         }
//         </>
//     )
// }

//integrate json server API and Loader 

import "./App.css"
import UserAdd from "./UserAdd"
import UserList from "./UserListApi"
import UserEdit from "./UserEditApi"
import { Routes , Route, NavLink} from "react-router"
export default function IntegrateApi(){
   
    return(
        <div>
           <ul className="nav-List">
            <li>
                <NavLink to="/">List</NavLink>
            </li>
            <li>
                
                <NavLink to="/Add">Add User</NavLink>
            </li>
           </ul>
            {/* <h2>Make Pages For Add User And User List Ui</h2> */}
           
            <Routes>
                <Route path="/" element={<UserList />} />
                 <Route path="/Add" element={<UserAdd />} />
                  <Route path="/edit/:id" element={<UserEdit />} />
            </Routes>
        </div>
    )
}