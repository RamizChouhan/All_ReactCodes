import { useState } from "react"

function Dynamic_Css(){
    const [cardStyle, setcardStyle] = useState({
                    border:"1px solid black",
                    width:"230px",
                    margin:"10px",
                    boxShadow:"10px 10px 3px 3px #ccc"
                })
  const [grid , setgrid] = useState(true)

  
 function ChangeTheme (bgColor , textColor){
    setcardStyle({...cardStyle,backgroundColor:bgColor , color:textColor})
 }           


    return(
        <div>
            <h1 style={{color:'red'}}>Inline Style in react js</h1>

            <button onClick={()=>ChangeTheme("black","white")}>Change Theme</button>
            <button onClick={()=>ChangeTheme("white","black")}>Default</button>
            <button onClick={()=>setgrid(!grid)}>Grid Toggle</button>

            <div id="parentDiv" style={{display: grid?"flex":"block" , flexWrap:"wrap"}}>
            <div style={cardStyle}>
                <img style={{width:'200px'}} src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="" />
                <div style={{padding:"5px"}}>
                    <h2>Ramiz Chouhan</h2>
                    <p>Software Developer</p>
                </div>
            </div>

             <div style={cardStyle}>
                <img style={{width:'200px'}} src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="" />
                <div style={{padding:"5px"}}>
                    <h2>Ramiz Chouhan</h2>
                    <p>Software Developer</p>
                </div>
            </div>

             <div style={cardStyle}>
                <img style={{width:'200px'}} src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="" />
                <div style={{padding:"5px"}}>
                    <h2>Ramiz Chouhan</h2>
                    <p>Software Developer</p>
                </div>
            </div>

             <div style={cardStyle}>
                <img style={{width:'200px'}} src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="" />
                <div style={{padding:"5px"}}>
                    <h2>Ramiz Chouhan</h2>
                    <p>Software Developer</p>
                </div>
            </div>

             <div style={cardStyle}>
                <img style={{width:'200px'}} src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="" />
                <div style={{padding:"5px"}}>
                    <h2>Ramiz Chouhan</h2>
                    <p>Software Developer</p>
                </div>
            </div>

             <div style={cardStyle}>
                <img style={{width:'200px'}} src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="" />
                <div style={{padding:"5px"}}>
                    <h2>Ramiz Chouhan</h2>
                    <p>Software Developer</p>
                </div>
            </div>

             <div style={cardStyle}>
                <img style={{width:'200px'}} src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="" />
                <div style={{padding:"5px"}}>
                    <h2>Ramiz Chouhan</h2>
                    <p>Software Developer</p>
                </div>
            </div>
            </div>
            </div>
            )
        }

 export default Dynamic_Css       