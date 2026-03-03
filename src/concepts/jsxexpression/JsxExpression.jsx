import React from 'react'
const JsxExpression = () =>{
    //jsx expression is used to access the js variables or functions inside the jsx | html
    //syntax---->()
    //!note --> inside the jsx expression is not possible to declare a variable but initialization is possible
    //!how to use js functions || 

    let username="sundari"
    let demo=()=>{
        console.log("demo function")
    }
    let is_active=true
    if(is_active===true){
        console.log("true block")
    }
    else{
        console.log("false block")
    }
    let arr=['sundari','sheela','mala']
    return (
        <div>
            <h1>{username}</h1>
            {username='leela'}
            <br/>
            {username}
            {<button onclick={demo}>Click</button>}
            {
                is_active?<h1>i am safe</h1>:<h1>i am not safe</h1>
            }
            <h1>{arr[0]}</h1>
            <h1>{arr[1]}</h1>
            <hr/>
            {
            arr.map((ele)=>{
                return <h1>{ele}</h1>
            })
        }

        </div>
    )
}
export default JsxExpression