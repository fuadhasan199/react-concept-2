import './App.css'
import { useEffect, useState } from "react"
export default function Fetch(){

const[users,setuser]= useState([])

useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users") 
  .then((res)=>res.json())
  .then((data)=>setuser(data))
},[]) 
return(
    <div>
 <h3>user-list :</h3> 
  
  {users.map((user)=>

      <div key={user.id} style={{border:"1px solid green",margin:"5px",borderRadius:"10px",marginTop:"15px",padding:"10px"}}> 

      <h4>Name: {user.name}</h4>
      <p>Email : {user.email}</p>
      <p>City : {user.address.city}</p>


      </div>
)} 
    




    </div>
)


}





