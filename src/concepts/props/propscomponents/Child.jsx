import React from 'react'
const Child = (Props) =>{
console.log(Props)
return (
<div>
    <h1>{Props.name}</h1>
    <p>{Props.age}</p>
    <h4>{Props.email}</h4>
    <hr/>
</div>
)    

}
export default Child