import React, { Fragment } from "react";
const ListAndKeys = () =>{
let arr=['sundari','sheela','leela','mala']
//key props always use to faster reconsolation process
//in key we can pass unique key values

    return(
        <div> 
            {

               arr.map((ele,index)=>{
                return(
                     <Fragment key={index}>
                        <h1>{ele}</h1>
                        <p>hii</p>

                     </Fragment>
                )
               })



            }
            </div>
    )
}
export default ListAndKeys