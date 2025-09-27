import  './css/style.css';
import style from './css/UserProfile.Module.css';

function UserProfile(){
    return(
        //For External Css 
        // <div>
        //     <h2 className='heading'>User Profile</h2>
        //     <div>
        //         <img className='img' src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="" />
        //     </div>
        // </div>

        <div>
           <h2 className={style.heading}>User Profile</h2>
           <div className={style.container}>
            
           <img className={style.img} src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="" />
           
           <div>
            <h2>Ramiz Chouhan</h2>
            <p>Software Developer</p>
           </div>
           </div>
        </div>
    )
}

export default UserProfile;