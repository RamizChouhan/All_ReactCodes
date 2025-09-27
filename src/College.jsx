import { useState } from "react"

export function College({name="College Names"}){
    const [cllg , Changename] = useState(0);
    return(
        <div>
            <h1>{name[cllg]}</h1>
            <button onClick={()=>Changename(cllg + 1)}>Next College</button>
          
        </div>
    )
}

