//isko ham style ke liye use kar rahe hai with props

export default function Wrapper({children}){
    return(
        <div style={{color:"red" , border:"5px solid black" , width:"300px" } }>
           {children}
        </div>
    )
} 