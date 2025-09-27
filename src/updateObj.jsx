import { useState } from "react"

export default function UpdateObj(){
    const [data , setData] = useState({
        name:'Ramiz',
        address:{
            city:'Rajasthan',
            country:'india',
        }
    })

    const handlName = (val) =>{
        data.name=val;
   
       setData({...data});
    }

    const handlcity = (city) =>{
        data.address.city = city;
        setData({...data,address:{...data.address,city}});
    }
    
    const handlcountry =(country)=>{
        data.address.country = country;
        setData({...data,address:{...data,address,city}});
    }
    return(
        <div>
            <h2>Updating Objects in state</h2>
            <input type="text" placeholder="Update Name..." 
            onChange={(event)=>handlName(event.target.value)}/>

             <input type="text" placeholder="Update City..." 
            onChange={(event)=>handlcity(event.target.value)}/>

            <input type="text" placeholder="Update Country..." 
            onChange={(event)=>handlcountry(event.target.value)}/>
            <h2>Name:{data.name}</h2>
            <h2>City:{data.address.city}</h2>
            <h2>Country:{data.address.country}</h2>
        </div>
    )
}