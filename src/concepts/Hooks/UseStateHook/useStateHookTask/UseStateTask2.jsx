import React from 'react'
const UseStateTask2 = () => {
    const [userData,setUserData]=useState({
        username:"Ratna",
        age:22,
        email:"ritu@gmail.com",
        phone:9568422787,
        gender:"female",
        loc:"BBSR",
        b_group:"o+"
    })
    const {username,age,email,phone,gender,loc,b_group}=userData
    const updateName = () =>{
        const newvalue = prompt("enter your name:")
        setUserData({...userData,username:newvalue})
    }
        
        const updateAge = () =>{
        const newAge =Number(prompt("enter your age:"))
        setUserData({...userData,age:newAge})
    }
            
        const updateEmail = () =>{
        const newEmail =prompt("enter your email:")
        setUserData({...userData,email:newEmail})
    }



 return (
    <div className ='task2'>
           <div className ="img">
                R
            </div>
            <div>

            </div>
        </div>
    </div>
 )

}
