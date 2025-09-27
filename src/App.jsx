// import { use, useDebugValue, useEffect, useState } from "react";
// import "./App.css";
// import Clock from "./Clock";
// import Counter from "./Props_useEffect";
// import UserProfile from "./UserProfile";
// import {Skills} from "./Skills"
// import Wrapper  from "./Wrapper"
// import Info from "./User";
// import { College } from "./College";
// import Counter from "./Counter";
// import ToDo from "./ToDo";
// import Msg from "./Header.jsx";
// import User from "./Passfun_asProps";
// import { useRef } from "react"
// import  UserInput  from "./ForwardRef";

// import { Usefragment } from "./Fragment";



// import AddUser from "./Adduser_Lifting";
// import DisplayUser from "./DisplayUser_Lifting";
// import { UseId } from "./UseId";




// function App() {

//  const [fruit,setfruit] = useState("Apple");

//  const update = () => {
//   setfruit("Banana");
//  }
// //  const fruit = "Apple";

// //  const update = () =>{
// //     fruit = "Banana";
// //     alert("run")
// //  }


//  return (
//    <div>
//      <h1>{fruit}</h1>
//     <button onClick={update}>Change fruit Name</button>

//     <Counter />

//    </div>
//  )
//   // const name = "Ramiz chouhan";
//   // const userobj = {
//   //       name : "Ramiz",
//   //       email : "ramiztest.com",
//   //       age  : 19,
//   // }    

//   // const userArr = ["sam","peter","brush"];

//   // const path = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUPIfiGgUML8G3ZqsNLHfaCnZK3I5g4tJabQ&s";

//   // function calcul(a,b,op){
//   //   if(op==="+"){
//   //     return a+b;
//   //   }else if(op==="-"){
//   //     return a-b;
//   //   }else if(op==="*"){
//   //     return a*b;
//   //   }else{
//   //     document.writeln("invalid");
//   //   }
//   // }
//   // const [count, setCount] = useState(0);

//   // return (
//   //   <div>
//   //     <ToDo />
//   //     <h1>Hello , {name}</h1>
//   //     <h2>{calcul(10,35,"+")}</h2>
//   //     <h3>{userobj.age}</h3>
//   //     <h4>{userArr[0]}</h4>
//   //     <img src={path}  />
//   //   </div>
//   // );
// }

// export function Toggle(){
//    const [display , setdisplay] = useState(true);

//    return(
//      <div>
//       <button onClick={()=>setdisplay(!display)}>Toggle</button>
//       {
//         display?<h1>Hacker</h1>:null
//       }
//      </div>
//    )
// }
// export default App;


//multiple codition check
// export function Multiple(){
//          const [count , setCount] = useState(0);
         
//          return (
              
//           <div>
//             <h1>{count}</h1>
//             <button onClick={()=>setCount(count+1)}>Count</button>
//             <h3>{count==0?"condition 0":
//                  count==1?"condition 1":
//                  count==2?"condition 2":
//                  count==3?"condition 3":
//                  count==4?"condition 4":
//                  count==5?"condition 5":
//                  <h1>other</h1>
                
//                  }</h3>
//           </div>

//          )
// }


//Props 
// function  Infofill(){
//   //object 
//   let user1 = {
//      name : "Raju",
//      email : "Raju123@gmail.com",
//      age :"15",
//   }

//     let user2 = {
//      name : "kaliya",
//      email : "kailya@gmail.com",
//      age :"22",
//   }

//     let user3 = {
//      name : "dolu",
//      email : "dolu@gmail.com",
//      age :"10",
//   }

//   //Array props 
//   let name = ["IIT" ,"ITI" ,"Du" , "Tharkur" ,"Sailee"];
//   return(
//     <div>
//             <h1>props Info</h1>
//        {/* <Info name="Ramiz" Email="RamizChouhan123@gmail.com" age="20" /> */}
//        <College name={name} />
//        <Info users = {user1} />
//        <Info users = {user2} />
//        <Info users = {user3} />
//     </div>
//   )

// }

// export default Infofill;



//isko ham style ke liye use kar rahe hai with props
// export function Style(){
//     return(
//       <div>
//       <Wrapper>
//          <h2>Hello EveryOne</h2>

//          <h2 style={{color:"orange"}}>Hello EveryOne</h2>

//          <h2 style={{color:"white"}}>Hello EveryOne</h2>

//          <h2 style={{color:"green"}}>Hello EveryOne</h2>
         
//       </Wrapper>

//          <Wrapper>
//          <h2>Hello EveryOne</h2>

//          <h2 style={{color:"orange"}}>Hello EveryOne</h2>

//          <h2 style={{color:"white"}}>Hello EveryOne</h2>

//          <h2 style={{color:"green"}}>Hello EveryOne</h2>
         
//       </Wrapper>

//          <Wrapper>
//          <h2>Hello EveryOne</h2>

//          <h2 style={{color:"orange"}}>Hello EveryOne</h2>

//          <h2 style={{color:"white"}}>Hello EveryOne</h2>

//          <h2 style={{color:"green"}}>Hello EveryOne</h2>
         
//       </Wrapper>
//       </div>
//     )
// }


//input controlled component with state
// export function App(){
//    const [name,SetName] = useState("");
//    const [password,SetPassword] = useState("");
//    const [email,SetEmail] = useState("");
//    return(
//       <div>
//         <form action="">
//          <h1>Login Form</h1>
//          <input type="text" placeholder="Enter Name..." value={name} onChange={(event)=>SetName(event.target.value)} />
//          <br /><br />

//          <input type="password" placeholder="Enter password..." value={password} onChange={(event)=>SetPassword(event.target.value)} />
//          <br /><br />

//          <input type="email" placeholder="Enter Email..." value={email} onChange={(event)=>SetEmail(event.target.value)} />
//          <br /><br />
//          <button type="submit">Submit</button>
//         </form>

//         <h2>{name}</h2>
//         <h2>{password}</h2>
//         <h2>{email}</h2>

//         <button onClick={()=>{SetName('') ,SetPassword(''), SetEmail('')}}>Clear</button>
//       </div>
//    )
// }

//checkbox components 
// export function Checkbox(){
//     return(
//         <Skills />
//     )
// }

//Radio Check Components
// export function RadioCheck(){
//     const [gender , setGender ] = useState("Female");
//     const [City , setCity] = useState("Rajasthan");
//     return(
//         <div>
//             <h1>Handle Radio And Dropdown</h1>
//             <h4>Select Gender</h4>
//             <input type="radio" onChange={(event)=>setGender(event.target.value)} name="gender" value="Male" id="male" checked={gender=="Male"} />
//             <label htmlFor="male">Male</label>
//             <input type="radio" onChange={(event)=>setGender(event.target.value)} name="gender" value="Female" id="female" checked={gender=="Female"}/>
//             <label htmlFor="female">Female</label>
//             <h3>Selected Gender : {gender}</h3>

//             <br /><br />
//             <h2>Select Your City </h2>
//             <select onChange={(e)=>setCity(e.target.value)} defaultValue={"Rajasthan"}>
//                 <option value="Noida" >Noida</option>
//                 <option value="Rajasthan" >Rajasthan</option>
//                 <option value="Delhi" >Delhi</option>
//                 <option value="Gujarat" >Gujarat</option>
//                 <option value="Mumbai" >Mumbai</option>
//                 <option value="Punjab" >Punjab</option>
//             </select>

//             <h2>Selected City: {City} </h2>

//         </div>
//     )
// }

//Array with Map 

// export function Data(){
//     const UsersInfo = [
//         {
//             name  :"Ramiz",
//             Email :"Ramiz@text.com",
//             id    :1,
//         },

//         {
//             name  :"Raju",
//             Email :"Raju@text.com",
//             id    :2,
//         },

//         {
//             name  :"Kaliya",
//             Email :"Kaliya@text.com",
//             id    :3,
//         },

//         {
//             name  :"Bheem",
//             Email :"Bheem@text.com",
//             id    :4,
//         },

//         {
//             name  :"Jagu",
//             Email :"jagu@text.com",
//             id    :5,
//         },

//         {
//             name  :"Nobita",
//             Email :"Nobita@text.com",
//             id    :6,
//         },
//     ]

//     return(
//         <div>
//             <h1>USER DATA </h1>
//             {
//                 <table border="1">
//                 <thead>
//                 <tr>
//                 <th>ID</th>
//                 <th>NAME</th>
//                 <th>Email</th>
//                 </tr>    
//                 </thead>   
//                 <tbody>
//                     {
//                         UsersInfo.map((user)=>(
//                             <tr key={user.id}>
//                                 <td>{user.id}</td>
//                                 <td>{user.name}</td>
//                                 <td>{user.Email}</td>
//                             </tr>
//                         ))
//                     }
//                 </tbody>
//                 </table>
//             }
//         </div>
//     )
// }

//Clock with Component

// export function App(){
//     const [color,setColor] = useState('greem');
//     const [Bg,setBg] = useState('black')
//     return(
//         <div>
//             <h1>Original Clock In React JS </h1>
//             <select onChange={(event)=>setColor(event.target.value)}>
//                 <option value={"red"}>Red</option>
//                 <option value={"blue"}>Blue</option>
//                 <option value={"green"}>Green</option>
//                 <option value={"orange"}>Orange</option>
//             </select>

//             <select onChange={(bgchange)=>setBg(bgchange.target.value)}>
//                 <option value="black">Black</option>
//                 <option value="white">White</option>
//                 <option value="red">Red</option>
//                 <option value="green">Green</option>
//                 <option value="orange">Orange</option>
//                 <option value="pink">pink</option>
//             </select>
//             <Clock colors={color}  bgColors={Bg}/>
//         </div>
//     )

// }

//nested looping
// export function Nestedloop(){
//     const CollegeData = [
//         {
//             name:"IIT",
//             city :"Delhi",
//             website:"www.ITT.com",

//            students:[
//             {
//                name:"Raj",
//                age:20,
//                email:"raj@123"
//             },
//             {
//                name:"Raju",
//                age:23,
//                email:"raju@123"
//             },
//             {
//                name:"Raja",
//                age:24,
//                email:"raja@123"
//             },
//             {
//                name:"Rajkumar",
//                age:26,
//                email:"kumar@123"
//             },
//            ] 
//         }, 
//         {
//             name:"ITI",
//             city :"Mumbai",
//             website:"www.ITI.com",

//            students:[
//             {
//                name:"Raj",
//                age:20,
//                email:"raj@123"
//             },
//             {
//                name:"Raju",
//                age:23,
//                email:"raju@123"
//             },
//             {
//                name:"Raja",
//                age:24,
//                email:"raja@123"
//             },
//             {
//                name:"Rajkumar",
//                age:26,
//                email:"kumar@123"
//             },
//            ] 
//         },
//         {
//             name:"CS",
//             city :"Rajasthan",
//             website:"www.CS.com",

//             students:[
//             {
//                name:"Raj",
//                age:20,
//                email:"raj@123"
//             },
//             {
//                name:"Raju",
//                age:23,
//                email:"raju@123"
//             },
//             {
//                name:"Raja",
//                age:24,
//                email:"raja@123"
//             },
//             {
//                name:"Rajkumar",
//                age:26,
//                email:"kumar@123"
//             },
//            ] 
//         },
//     ]
//     return(
//          <div>
//          {
//             CollegeData.map((college)=>(
//               <div>
//                 <h1>Name:{college.name} </h1>
//                 <ul>
//                   <li>
//                      <h3>city:{city}</h3>
//                   </li>
//                     <li>
//                      <h3>Website:{website}</h3>
//                   </li>
//                 </ul>
//               </div>
//             ))
//          }

//          </div>
//     )
//}

//useEffect
// export function  AppCallOnce(){
// const [counter, setCounter] = useState(0);
// const [data,setData] = useState(0)

// function CallOnce(){
//    console.log("CallOnce Function called");
// }

// useEffect(()=>{
//    CallOnce();
// }) // call every time 

// useEffect(()=>{
// CallOnce();
// },[]) // call only once

// useEffect(()=>{
//    CallOnce();
// },[counter]) // call on changing single state ,single dependency jab counter change update hoga tab hi chalega

// useEffect(()=>{
//    CallOnce();
// },[counter,data])  //call on changing both state , multiple state dependency change and update hoga tab hi chalega 

// useEffect(()=>{
//    CallOnce();
// },[prop]) //call on changing prop

// side effect mtlb ham koi aur state ko update kar rhe hai but uske sath sath kuch aur cheez se bhi baar bar call ho rahe hai jaise functions

//    return(
//       <div>
//          <h1>UseEffect Hook</h1>
//          <button onClick={()=>setCounter(counter + 1)}>Counter {counter}</button>
//          <button onClick={()=>setData(data + 1)}>data {data}</button>

//       </div>
//    )
// }

//use useEffect for props sideEffect
// function App_props_useEff(){
//     const [count , setCount] = useState(0);
//      const [data , setData] = useState(0);
//      const [display , setDisplay] = useState(true);
//     return(
//         <div>
//             {
//                 display?  <Counter PropsCount = {count}  PropsData = {data}/>:null
//             }
          
//             <button onClick={()=>setCount(count + 1)}>Counter</button>
//             <button onClick={()=>setData(data + 1)}>Data</button>
//             <button onClick={()=>setDisplay(!display)}>Display Toggle</button>
//         </div>
//     )
// }

// export default App_props_useEff;

//Style with Modules

// export function App(){
//     return(
//         <div>
//             {/* for External Css
//             <h1 className="heading">Style With Module In React Js</h1> */}
 
//             <h1 >Style With Module In React Js</h1> 
//             <UserProfile />
//         </div>
//     )
// }

//pass function as props 
// function App_Passfun_AsProps(){
//  const displayName = (name)=>{
//     alert("Hello :"+name)
//  }

//     return(
//         <div>
//        <h1>call parent component function from child component</h1>
//        <User displayNameProps={displayName}/>
//     </div>
//     )
// }

// export default App_Passfun_AsProps;


//ForwardRef in react js 
// export function App_ForwardRef(){
//     const inputRef = useRef(null)

//     const updateInput =()=>{
//         inputRef.current.value = 1000
//         inputRef.current.focus();
//         inputRef.current.style.color = "red";
//         inputRef.current.style.border = "2px solid black";
//         inputRef.current.style.width = "50%";
//         inputRef.current.style.height = "100px";

//     }
//     return(
//         <div>
//             <h1>Forward Ref</h1>
//            <UserInput ref= {inputRef} />
//             <button onClick={updateInput}>Update input field</button>
//         </div>
//     )
// }

//use useFormstatus for check status 
// import {useFormStatus} from 'react-dom';
// export function App_useFormStatus(){

//    async function handleSubmit (formData){
//     const userName = formData.get("UserName");
//     const PassWord = formData.get("PassWord");
   
//        await new Promise(res=>{
//             setTimeout(()=>{
//              console.log("User Name :",userName);
//              console.log("PassWord :",PassWord);
//              console.log("submit");
//              res();
//             },2000)
//         })
//     }

//     function Customerform(){
//         const {pending} = useFormStatus();
//         console.log(pending);

//         return(
//             <div>
//                <input type="text" name='UserName' placeholder='Enter Name..'/> <br /><br />
//                 <input type="password" name='PassWord'  placeholder='Enter PassWord..' /><br /><br />
//                 <button type="submit"  disabled={pending}>{pending?'submitting..':'submit'}</button>
//             </div>
//         )

//     }
   
//     return(
//         <div>
//             <h1>useFormStatus hook in react js 19</h1>
//             <form action={handleSubmit} method='post'>
//                 <Customerform />
//             </form>
//         </div>
//     )
// }


//use useTransition 
// import { useTransition } from "react"
// export function App_useTransition(){
// const [pending , startTransition] = useTransition(false);

//  function handleTransition(){

// startTransition(async()=>{
//       await new Promise((res)=>{
//         setTimeout(()=>{
//             console.log("transition...");
//             res();
//         },2000);
//     })
// })

// }
//     return(
//         <div>
//             <h1>useTransition in React js </h1>
//             {
//                 pending?<img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Loading_icon.gif" alt="" />:null
//             }
//             <button disabled={pending} onClick={handleTransition}>Click</button>
//         </div>
//     )
// }


// Lifting up in react js 
// import { useState } from "react";
// function App_LiftingUp(){
   
//        const [user,setuser] = useState("");
//     return(
//         <div>
//          <AddUser setuser={setuser}/>
//          <DisplayUser user={user}/>

//         </div>
//     )
// }
// export default App_LiftingUp;


//useId use hota hai input fleid ko label se link karne k liye hai hamko har bar unique id generate kar ke deta hai

// export function AppUseId(){
//     return(
//         <div>
//             <h2>useId in react js </h2>
//             <UseId/>
//             <hr style={{border:"5px solid black"}} />
//             <UseId />     
//        </div>
//     )
// }

//fragment jab ham div use karte the toh yah hai hamara ek parent element ban jata tha but but empty hota tha
//but agar ham zyda component ban rahe hai aur uske andar bhi aise hi div ban rahe hai aur agar ham loop use kar rahe hai to hamre pass bhtt 
//hi zyda div ho jayeg iss problem ko solve karta hai fragment 
// export function AppFragment(){
//     return(
//         <Usefragment />
//     )
// }

//create use hook
// import useToggle from "./useToggle";
// export function AppcreateHook(){
//     const [value,togglevalue] = useToggle(true);
//     console.log("value",value)
//     return(
//         <div>
//             <button onClick={togglevalue}>toggle</button>
//             <button onClick={()=>togglevalue(false)}>hide</button>
//             <button onClick={()=>togglevalue(true)}>show</button>
//            {
//             value?<h2>Custom Hook in React js</h2>:null
//            }
//         </div>
//     )
// }


//context api
// import { useState } from "react"
// import College  from "./collegectt"
// import { SubjectContext } from "./contextdata"
// export default function AppContApi(){
//     const [subject,setSubject] = useState("English")
//     return(
//          <div style={{backgroundColor:'yellow',padding:10}}>
//        <SubjectContext.Provider value={subject}>
//         <select value={subject} name="" id="" onChange={(event)=>setSubject(event.target.value)}>
//            <option value>Select Subjects</option>
//             <option value="Maths">Maths</option>
//             <option value="English">English</option>
//             <option value="DataStructure">DataStructure</option>
//             <option value="OpetatingSytem">OpetatingSytem</option>

//         </select>
//          <h1>Context API</h1>
//          <button onClick={()=>setSubject("")}>Clear Subject</button>
//         <College />
//        </SubjectContext.Provider>
//         </div>
//     )
// }

//React router,React App Ko multi-page website ka feel deta hai bina actual reload ke
//BrowserRouter ye pura router system ko wrap karta hai
//Routes+Route ya batata hai konsa comp kis URL per chalega
//Link yah normal <a> tag hai bas reload nhi karta hai

//First time use
// import {ArrayUpdate} from "./ArrayUpdate"
import Dynamic_Css   from "./DynamicCss"
import {Skills} from "./Skills.jsx"
import { ProgramRoute } from "./Programming.jsx"
import { PageError } from "./PageNotFound.jsx"
import {Routes, Route} from "react-router"
import { RouterNavLinks } from "./RouterLinks"
import { PythonR } from "./PythonRoute.jsx"
import { JsR } from "./JsRoute.jsx"
import { JavaR } from "./JavaRoute.jsx"
import { UserList } from "./UserForRoute.jsx"
import { UserDetails } from "./UserDetailsForRoute.jsx"



// export function App_Router(){
//     return(
//         <>
//         <h1 className="text-5xl font-bold text-red-500 underline ">
//       Hello world!
//     </h1>

//     <p className="bg-red-800 text-white font-bold text-center">Hello react developer</p>

//           {/* <RouterLinks /> */}
//            <Routes>
//             <Route element={<RouterNavLinks />}>
//             <Route path="/array" element={<ArrayUpdate />} />
//             <Route path="/Dynamic_Css" element={<Dynamic_Css />} />
//             <Route path="/Skills" element={<Skills/>} />
//             <Route path="/Users/List?" element={<UserList />} />
//             <Route path="/Users/:id/:name?" element={<UserDetails />} />
            
//             </Route>



//             <Route path="/Programming" element={<ProgramRoute />} > 
//             <Route index element={<PythonR />} />
//             <Route path="Js" element={<JsR />} />
//             <Route path="Java" element={<JavaR />} />
//             </Route>
            
//             <Route path="/*" element={<PageError />} />
//           </Routes>
//         </>
//     )
// }
//  import {Routes } from "react-router"
// export function App_RouterEg(){
//     return(
//         <>
//         <Routes></Routes>
//         Basic Pages With React-Routing
//         </>
//     )
// }


//Lazy Loading
// import { lazy, Suspense, useState } from "react"
// const UserforLazyeg = lazy(()=>import("./LazyUser"));

// export function LazyApp(){
//  const [load,setLoad] = useState(false)
//     return(
//         <div>
//             <h1>Lazy Loading</h1>
//             {
//                 load?<Suspense fallback={<h1>Loading...</h1>}><UserforLazyeg /></Suspense>:null
//             }
           
//             <button onClick={()=>setLoad(true)}>User Load</button>
//         </div>
//     )
// }

import { Suspense , use } from "react"
const fetchData = () =>fetch("https://dummyjson.com/users").then((response)=>response.json());

const userResource = fetchData();
export default function UseApi_Rest(){
  return(
    <div>
        <h2>Use API in React js</h2>
       <Suspense fallback={<p>Loading...</p>}>
        <Users userResources={userResource}/>
        </Suspense>

    </div>
  )
}

const Users=({userResources})=>{
        const userData = use(userResources);
        console.log(userData.users);
    return(
        <div>
            <h2>Users List</h2>
            {
                userData?.users?.map((user)=>(
                    <h2>{user.firstName}</h2>
                ))
            }
        </div>
    )
}