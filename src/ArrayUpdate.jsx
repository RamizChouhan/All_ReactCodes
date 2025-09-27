import { useState } from "react";

export  function ArrayUpdate(){
  const [data,setdata] = useState([
    'ramiz','saniya','sanu'
  ])

  const [datadetails,setdatadetails] = useState([
    {name:'ramiz',age:20},
    {name:'kumar',age:23},
    {name:'karan',age:25},
  ])

  const handlUser=(name)=>{
    let newdata = [...data];
    newdata[2] = name;
    setdata(...newdata);
  }

  const handluserage=(age)=>{
   datadetails[datadetails.length-1].age = age;
   console.log(datadetails);
   setdatadetails(datadetails)
  }
    return(
        <div>
            <h2>Updating Array In State not work </h2>
            <input type="text" placeholder="enter last user name.." onChange={(event)=>handlUser(event.target.value)}/>
           {
            data.map((item,index)=>{
            return <h3 key={index}>{item}</h3>
            })
           }

           <hr />
           <input type="text" placeholder="enter last user name.." onChange={(event)=>handluserage(event.target.value)}/>

           {
            datadetails.map((item,index)=>{
              return  <h3 key={index}>{item.name},{item.age}</h3>
            })
           }
        </div>
    );
}