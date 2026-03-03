import React, { useState } from 'react'

const ControlledForms = () => {
    const [formData,setformData]=useState({
        username:"",
        email:"",
        password:"",
        phoneno:""
    })
    const handleInput=(e)=>{
        const {name,value}=e.target
        setformData({...formData,[name]:value})
    }
    const handleForm=(e)=>{
        e.preventDefault()
        console.log(formData)
    }
  return (
    <div>
        <form onSubmit={handleForm}>
            <input type="text" placeholder='username' name='username' onChange={handleInput}/>
            <br />
            <input type="email" placeholder='email' name='email' onChange={handleInput}/>
            <br />
            <input type="password" placeholder='password' name='password' onChange={handleInput}/>
            <br />
            <input type="number" placeholder='phoneno' name='phoneno' onChange={handleInput}/>
            <br />
            <button>submit</button>
        </form>
        <h1>{formData.username}</h1>
        <h1>{formData.email}</h1>
        <h1>{formData.password}</h1>
        <h1>{formData.phoneno}</h1>

    </div>
  )
}

export default ControlledForms