import React, { Fragment } from "react";
const ReactFragments = () =>{
    let arr=['sundari','sheela','leela','mala']
    return(
        <>
        <ul>{
               arr.map((ele)=>{
                return(
                    <>
                       <li>{ele}</li>
                       <a herf="">{ele}</a>
                    </>
                )
               })


            }</ul>
        {/* <Fragment>
            <h1>hii</h1>
        </Fragment>
             */}
            
    </>
    )
}
export default ReactFragments