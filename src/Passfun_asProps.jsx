function User({displayNameProps}){
    const UserName = prompt("Enter Your Name :")
    return(
        <div>
            <button onClick={()=>{displayNameProps(UserName)}}>Display name</button>
        </div>
    )
}
export default User;