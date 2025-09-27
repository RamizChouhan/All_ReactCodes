import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

function UserEdit() {
    const { id } = useParams();

    const [name, setName] = useState("")
    const [age, setAge] = useState("")
    const [email, setEmail] = useState("")
    const navigate = useNavigate();
    const url = "http://localhost:3000/users/" + id;

    useEffect(() => {
        getUserData();
    }, [])

    const getUserData = async () => {
        let response = await fetch(url);
        response = await response.json();
        console.log(response);
        setName(response.name);
        setAge(response.age);
        setEmail(response.email)
        
    }

    const updateUserData = async () =>{
        let response = await fetch(url,{
            method:'Put',
            body:JSON.stringify({name,age,email})
        });
        response = await response.json();
        console.log(response)
        if(response){
            alert("User Data Updated");
            navigate("/");
        }

    }
    return (
        <div style={{ textAlign: "center" }}>
            <h3>Edit User Details</h3>
            <input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="User Name.." className="border-2 solid border-black rounded pl-4" /><br /><br />
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="User Email.." className="border-2 solid border-black rounded pl-4" /><br /><br />
            <input type="number" value={age} onChange={(event) => setAge(event.target.value)} placeholder="User Age.." className="border-2 solid border-black rounded pl-4" /><br /><br />
            <button onClick={updateUserData} className="bg-gray-400 p-2 rounded font-bold">Update User</button>
        </div>
    )
}

export default UserEdit;