import React, { useState } from 'react'
import { GoHeartFill } from 'react-icons/go'
import { IoIosHeartEmpty } from "react-icons/io";
import { MdHeartBroken } from "react-icons/md";

const UseStateTask1 = () =>{
    const[proposal,setProposal]=useState(null)
    const acceptProposal=()=>{
        setProposal(true)
    }
    const rejectproposal=()=>{
        setProposal(false)
    }
    const reset=()=>{
        setProposal(null)
    }


    return (
        <div className='mainbox'>
         <div className="box">
             {
                proposal===null?<IoIosHeartEmpty />:(proposal===true)?<GoHeartFill fill='red' />:<MdHeartBroken fill='red' />
             }

         <div className="btn">
            <button onClick={acceptProposal}>Accept 😍</button>
            <button onClick={rejectproposal}>Reject 😒😣😥</button>
            <button onClick={reset}>change your mind</button>

         </div>
         

         </div>


        </div>
    )
}
export default UseStateTask1
