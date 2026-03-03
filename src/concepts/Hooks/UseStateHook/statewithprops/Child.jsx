import React from 'react'

const Child = ({count}) =>{
    console.log("child")
    
    return (
        <div>
            <h2>{count}in Child</h2>
            <button onClick={()=>setCount(count+1)}>update from child</button>
            
        </div>
    )
}
export default Child
