import { useContext } from "react"
import { SubjectContext } from "./contextdata"

export default function Subjeccomponent(){
    const subject = useContext(SubjectContext)
    return(
        <div style={{backgroundColor:'red',padding:10}}>
        <h2>Subjec is:{subject}</h2>
        </div>
    )
}