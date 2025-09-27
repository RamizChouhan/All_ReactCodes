import { useState } from "react"

export function Skills(){
    const [skill,setSkills] = useState([]);

    const handleSkills=(event)=>{
        
      console.log(event.target.value , event.target.checked);
      if(event.target.checked){
        setSkills([...skill, event.target.value])
      }else{
        setSkills([...skill.filter((item)=>item != event.target.value)])
      }
    }
    return(
       <div>
        <h2>Select Your Skills</h2>
        <input type="checkbox" id="php" value="PHP" onChange={handleSkills}/>
        <label htmlFor="php">PHP</label>
        <br /><br />

        <input type="checkbox" id="js" value="JS" onChange={handleSkills}/>
        <label htmlFor="js">JS</label>
        <br /><br />

        <input type="checkbox" id="node" value="NODE" onChange={handleSkills}/>
        <label htmlFor="node">NODE</label>
        <br /><br />

        <h1>{skill.toString()}</h1>
       </div>
    )
}

