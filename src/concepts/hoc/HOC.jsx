import React from 'react'
import Bike from './Bike'
import PetrolPump from './PetrolPump'

const HOC = () => {
  return (
    <div>
        <PetrolPump>
            <Bike name="RX100"/>
        </PetrolPump>
       
        <Bike name='splendor'/>
       
    </div>
  )
}

export default HOC