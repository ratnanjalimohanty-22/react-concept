import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='w-screen h-19.5  bg-gradient-to-r from-pink-500 to-indigo-600 flex iteams-center justify-around p-3.5'>
        <div className='w-[15%] h-full flex items-center justify-center text-3xl font-serif` '>Logo</div>
        <ul className='w-[45%] h-full flex iteam-center justify-center'>
            <li className='p-2 hover:bg-cyan-100 cursor-pointer rounded-lg font-bold'><Link to="/Home">Home</Link></li>
            <li className='p-2 hover:bg-cyan-100 cursor-pointer rounded-lg font-bold'><Link to="/About">About</Link></li>
            <li className='p-2 hover:bg-cyan-100 cursor-pointer rounded-lg font-bold'><Link to="/Projects">Projects</Link></li>
            <li className='p-2 hover:bg-cyan-100 cursor-pointer rounded-lg font-bold'><Link to="/Contact">Contact</Link></li>
        </ul>
        <button className='px-7 py-2 bg-amber-300' ><Link to="/Login">Login</Link></button>

    </div>

  )
}

export default Navbar