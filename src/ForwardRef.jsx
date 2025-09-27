// import { forwardRef } from "react"

//  const UserInpt = (props , reference) =>{
//     return(
//         <div>
//              <input type="text" ref={reference}/>
//         </div>
//     )
// }

// export default forwardRef(UserInpt);

const UserInpt = (props) =>{
    return(
        <div>
            <input type="text" ref={props.ref}/>
        </div>
    )
}
export default UserInpt;