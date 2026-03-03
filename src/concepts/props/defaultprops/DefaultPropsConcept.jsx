import React from 'react'
import DefaultCard from './DefaultCard'
const DefaultPropsConcept = () =>{
    const data=[
        {
            username:"sundari",
            age:23
        },
        {
            age:18
        },
        {
            username:"Mala"
            
        }
    ]

    //console.log(Boolean)
    return(
        <div>
            {
                data.map((ele)=>{
                    return(
                        <DefaultCard user={ele}/>
                    )
                })
            }
        </div>
    )
    
}
export default DefaultPropsConcept
