import { useState } from "react"

const UseStateTask3=()=>{
    const [uData, setUData]= useState([])

    const fdata = async ()=>{
       try{
        const data= await fetch ("https://api.github.com/users")
        const res= await data.json()
        setUData(res)
       }
       catch (error){
           console.log(error);
           
       }
    }
    console.log(uData);
}
export default UseStateTask3