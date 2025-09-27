import { useActionState, useState } from "react";

//Simple Validation Form
// export function Validation() {
//     const [name,setName] = useState('');
//     const [nameErr,setNameErr] = useState('');

//        const [Password,setPassword] = useState('');
//     const [PasswordErr,setPasswordErrr] = useState('');


//     const handlName = (event) =>{
//         console.log(event.target.value);
//         if(event.target.value.length > 5){
//             setNameErr("Please Enter Valid UserName, Only 5 Characters Allowed");
//         }else{
//             setNameErr('');
//         }
//     }

//       const handlePassword = (event) =>{
//        let regex = /^[A-z0-9]+$/i
//         if(regex.test (event.target.value)){
//             setPasswordErrr();
//         }else{
//             setPasswordErrr("Please Enter Valid PassWord, Only Number & Alphbates Allowed");

//         }
//     }
//     return (
//         <div>
//             <input type="text"  onChange={handlName} placeholder="Enter Name.." className="border-2 solid border-black rounded pl-4" /><br /><br />
//             <span className="text-red-500">{nameErr}</span>
//             <input onChange={handlePassword} type="text" placeholder="Enter Password..." className="border-2 solid border-black rounded pl-4" /><br /><br />
//             <span className="text-red-500">{PasswordErr}</span>
//             <button  disabled={PasswordErr || nameErr}  className="bg-blue-400 p-2 ml-14 rounded font-bold disabled:opacity-40">Login</button>
//         </div>
//     );
// }

//useActionState Form
export function Validation() {
    const handleLogin = (prevData, formdata) => {
        let name = formdata.get('name');
        let password = formdata.get('password');
        let regex = /^[A-z0-9]+$/i;

        if (!name || name.legth > 5) {
            return { error: "Name Should not container more than 5 characters " ,name,password}
        } else if (!regex.test(password)) {
            return { error: "Password can container only number and alphabets than 5 ",name,password }
        } else {
            return { message: "Login Successfully",name,password }
        }
    }
    const [data, action, pending] = useActionState(handleLogin);

    return (
        <div>
            <h2>Validation With UseActionState In React</h2>
            {
                data?.message && <span className="text-green-500 ">{data?.message}</span>
            }

            {
                data?.error && <span className="text-red-500">{data?.error}</span>
            }
            <form action={action} >
                <input type="text" defaultValue={data?.name} name="name" placeholder="Enter User Name" className="border-2 solid border-black rounded pl-4" /><br /><br />
                <input type="text" defaultValue={data?.password}  name="password" placeholder="Enter User PassWord" className="border-2 solid border-black rounded pl-4" /><br /><br />
                <button disabled={data?.error} className="bg-blue-400 p-2 ml-14 rounded font-bold disabled:opacity-40">Login</button>

            </form>
        </div>
    )
}