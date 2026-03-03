import React from 'react'
const UserStateCase1 = () =>{
    const[count,setCount]=userState(0)
    console.log(count)
  //  const updateVal = () =>{
  //      setCount(count+1)
  //  }
    //updateVal()

return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>{setCount(count+1)}}>Click</button>
    </div>
)
}
export default UserStateCase1