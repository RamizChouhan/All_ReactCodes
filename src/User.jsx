function Info({users}){
  
    return(
    <div>

      <hr />
     <h1>Name: {users.name}</h1>
     <h1>Email: {users.email}</h1>
     <h1>Age: {users.age}</h1>

    </div>
  )

}

export default Info;