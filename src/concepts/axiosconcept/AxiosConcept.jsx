// import React, { useEffect } from 'react'
// const AxiosConcept =() =>{
//     const [products,setProductes]=ueState([])

//     //! axios is a THIRD PARTY library . it is used to handle the api/http request in frontend//

//     // GET:-GET THE DATA FROM SERVER
//     //POST:-FROM FRONTEND SEND THE DATA
//     //PUT:-COMPLETELY REMOVE THE OLD ONE AND PUT THE NEW ONE
//     //PATCH:-
//     //DELETE:-
//    ///PROMISES IS A NONBLOCKING CODE
//    const fdata=async()=>{
//     const {data} = await axios.get("https://fakestoreapi.com/products")
//     setProductes(data)
//    }
//     useEffect(()=>{
//         fdata()
//     },[])
    
//     return (
//         <div>
            
//             <h1>AxiosConcept</h1>{
//                 products.length===0? <h1>Loading</h1>:products.map(ele , index)=>{
//                     return(<h1 key={index}>{ele.title}</h1>)
//                 }
//             }
            
            
            
//             </div>
//     )
// }
// export default AxiosConcept