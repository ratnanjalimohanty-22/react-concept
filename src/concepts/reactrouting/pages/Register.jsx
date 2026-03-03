import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setFormData] = useState({
      email: "",
      password: "",
    });


    const navigate=useNavigate()


  
    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]:e.target.value
      })
    };
  
    const handleSubmit = (e) => {
      e.preventDefault();
      localStorage.setItem("userdetails",JSON.stringify(formData))
      toast.success("Registered successfully",{position:"top-right"})
      navigate("/login")
    };
  
    return (
      <div className="w-screen h-screen flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-[350px] h-[350px] bg-gray-100 flex flex-col items-center gap-6 rounded-lg p-4"
        >
          <h1 className="text-xl font-bold font-sans">Register</h1>
  
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="w-full p-2 border-2 rounded"
            value={formData.email}
            onChange={handleChange}
          />
  
          <input
            type="password"
            name="password"
            placeholder="Enter your Password"
            className="w-full p-2 border-2 rounded-lg"
            value={formData.password}
            onChange={handleChange}
          />
  
          <button
            type="submit"
            className="w-full py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Register
          </button>
  
          <p className="text-sm">
            If you have an account?
            <span className='text-cyan-600 cursor-pointer hover:underline'>
              <Link to="/login">Sign In</Link>
            </span>
          </p>
        </form>
      </div>
    );
  };

export default Register