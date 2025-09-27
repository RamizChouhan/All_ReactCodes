import { useState } from "react"

export default function UserAdd() {
    const [name, setName] = useState("")
    const [age, setAge] = useState("")
    const [email, setEmail] = useState("")

    const createUser = async () => {
        console.log(name, age, email);
        const url = "http://localhost:3000/users";
        let response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, age })
        });


        response = await response.json();
        if (response) {
            alert("New User Added")
        }
    }
    return (

        <div style={{ textAlign: "center" }}>
            <h1>Add New User</h1>
            <input type="text" onChange={(event) => setName(event.target.value)} placeholder="Enter Name.." />
            <br /><br />
            <input type="text" onChange={(event) => setAge(event.target.value)} placeholder="Enter Age.." />
            <br /><br />
            <input type="text" onChange={(event) => setEmail(event.target.value)} placeholder="Enter Email " />
            <br /><br />
            <button onClick={createUser} className="bg-blue-600 w-32 rounded h-10 text-white font-bold">Add User</button>
        </div>


    )
}