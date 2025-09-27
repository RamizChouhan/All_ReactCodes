import styled from 'styled-components' 

export function Styled_Comp(){

    //Normal Css Style 
    // const Heading  = styled.h4 `
    //  color:red;
    //  border:1px solid black;
    //  margin:10px;
    //  padding:10px;
    //  font-size:40px;
    //  `

    //Style In function react object styled
    const Heading = styled.h4({
     color:"red",
     border:"1px solid black",
     borderRadius:"10px",
     margin:"10px",
     padding:"10px",
     fontsize:"40px",
    })     
    return (
        <div>
            <h2>Styled Component with React js</h2>
            <Heading>style by styled component </Heading>
        </div>
    )
}