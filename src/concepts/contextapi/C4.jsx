import React, { useContext } from 'react'
import C3 from './C3'
import { GlobalContext } from './ContextApiConcept'

const C4 = () => {
    const res=useContext(GlobalContext)
    console.log(res)
  return (
    <div>
        
    </div>
  )
}

export default C4