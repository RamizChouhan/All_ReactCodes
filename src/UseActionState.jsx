import { useActionState } from "react"

export function UseAction(){
   const handlsubmit = async (previousdata,formdata) =>{
       let name = formdata.get('name');
       let password = formdata.get('password');
  

       await new Promise(res=>setTimeout(res,2000))
            console.log("user name:"+name+","+"password :"+password);

    if(name && password){
        return {message:'data Submited',name,password}
    }else{
        return {error:'data not submited enter proply ',name,password}
    }
   } 
const [data,action,pedding] = useActionState(handlsubmit,undefined);
    return(
        <div>
            <h1>useAction Hook In React JS</h1>
            <form action={action}>
                <input defaultValue={data?.name} type="text" placeholder="Enter Name" name="name"/><br /><br />
                <input defaultValue={data?.password} type="password" placeholder="Enter Password" name="password" /><br /><br />
                <button disabled={pedding}>Submit Data</button><br /><br />
               
            </form>

                {
                    data?.error && <span style={{color:'red'}}>{data?.error}</span>
                }
                {
                    data?.message && <span style={{color:'green'}}>{data?.message}</span>
                }

                <h2>Name : {data?.name}</h2>
                <h2>Password : {data?.password}</h2>
        </div>
    )
}