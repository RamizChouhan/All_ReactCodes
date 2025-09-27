import { useRef ,useState } from "react";

// export function UseRef_fun(){
//     const inputRef = useRef(null)
   
//     function handleFocus(){
//         inputRef.current.focus()
//         inputRef.current.style.border='2px solid red';
//         inputRef.current.style.color="green";
//     }

//     function handleshowvalue(){
//         alert("input value :"+inputRef.current.value)
//     }

//     return(
//         <div>
//             <h1>useRef used in React </h1>
//             <input type="text" ref={inputRef} />
//             <button onClick={handleFocus}>Focus</button>
//             <button onClick={handleshowvalue}>show</button>
//         </div>
//     )
    
// }

// export function UseRef_fun(){
//    const inputref = useRef(null)
//    const divref = useRef(null)

//     function handler(){
//         inputref.current.focus()
//         inputref.current.style.border="2px solid red";

//         divref.current.innerText="this is useref change text";
//         divref.current.style.border="2px solid black"
        
//     }

//     return(
//         <div>
//             <h1>used useref to dom </h1>
//             <input type="text" ref={inputref} />
//             <div ref={divref}>this is normall div text</div>
//             <button onClick={handler}>Change</button>
//         </div>
//     )
// }




// export function UseRef_fun() {
//   const boxesRef = useRef([]);


//   function changeColors() {
//     boxesRef.current.forEach((boxs,i)=>{
//         if(boxs){
//             boxs.style.background = i % 2==0?"red":"green";
//         }
//     });
//   }

//   return (
//     <div>
//       <div ref={el => (boxesRef.current[0] = el)}>Box 1</div>
//       <div ref={el => (boxesRef.current[1] = el)}>Box 2</div>
//       <div ref={el => (boxesRef.current[2] = el)}>Box 3</div>
//     <div ref={el => (boxesRef.current[2] = el)}>Box 4</div>
//         <div ref={el => (boxesRef.current[2] = el)}>Box 5</div>
//          <div ref={el => (boxesRef.current[2] = el)}>Box 6</div>
      
//       <button onClick={changeColors}>Change Colors</button>
//     </div>
//   );
// }

export function UseRef_fun(){
   const p = useRef(null)
   const [toggle ,settoggle] = useState(true);


   function ChangeStyle(){
    if(!toggle){
         p.current.style.innertext="hello bhai log kaise chal raha react js";
         p.current.style.color="red";
        p.current.style.fontSize="20px"
        p.current.style.backgroundColor="black"
    }else{
        p.current.style.innertext="Hello developers now we learn React js";
         p.current.style.color="black";
          p.current.style.backgroundColor="white"
    }
    settoggle(!toggle);
   }

//    function ChangeStyle(){
//     p.current.style.innertext="hello bhai log kaise chal raha react js";
//     p.current.style.color="red";
//     p.current.style.fontSize="20px"
//     p.current.style.backgroundColor="black"
//    }
// function Toggle(){
//     if (!ChangeStyle)?ChangeStyle():null
// }

   return(
    <div>
        <p ref={p}>Hello developers now we learn React js</p>
        <button onClick={ChangeStyle}>Change style</button>
    </div>
   )
}


