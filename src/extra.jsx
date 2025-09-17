import { useState } from "react"; 


export default function Extra(){

  const [porag,setCount] =useState(0) 

  const handleInc=()=>{
   setCount(porag+1) 
  } 

  const handleDes=()=>{
   setCount( porag -1)
  } 
  const reset=()=>{
    setCount(0)
  }



 return(
        <div style={{textAlign:"center",marginTop:"50px"}}>
      <h1>Count : {porag}</h1> 
      <button onClick={handleInc}>+</button>
      <button onClick={handleDes}>-</button>
      <button onClick={reset}>Reset</button>
   
    </div> 
 )



}