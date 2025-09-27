import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
// import "./App.css"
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

export default function UserList(){
    const [userData ,setUserData] = useState([]);
    const [loading , setLoading] = useState(false)
    const navigate = useNavigate("");
    const url = "http://localhost:3000/users";
    useEffect(()=>{
        setLoading(true)
        getUserData()
    },[])
 async function getUserData(){
    let response = await fetch(url);
     response = await response.json();
    //  console.log(response);
     setUserData(response)
     setLoading(false);
 }
  
 const deletUser = async (id) => {
    let resposive = await fetch(url+"/"+id,{
        method:'delete'
    });
     resposive = await resposive.json();
     if(resposive){
        alert("record deleted")
        getUserData();
     }
 }
const editUser = (id) =>{
    navigate("/edit/"+id)
}

    return(
        <div>
            {/* <h2>Intergrate JSON Server API and Loader</h2> */}
           
             <ul className="user-list">
                    <li><strong>Name</strong></li>
                     <li><strong>Age</strong></li>
                      <li><strong>Email</strong></li>
                      <li><strong>Action</strong></li>
                </ul>
          {   
          !loading? 
              userData.map((user)=>(
                <ul key={user.name} className="user-list">
                    <li>{user.name}</li>
                     <li>{user.age}</li>
                      <li>{user.email}</li>
                      <li>
                        <button onClick={()=>{deletUser(user.id)}} className="bg-gray-500 w-32 rounded h-10 text-white font-bold mr-2">Delete</button>
                        <button onClick={()=>{editUser(user.id)}} className="bg-gray-500 w-32 rounded h-10 text-white font-bold">Edit</button>
                        </li>
                     
                </ul>
                ))
                :<h2>Data loading...</h2>
            }
        </div>
    )
}