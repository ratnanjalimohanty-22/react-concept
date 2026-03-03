import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { BsEye } from "react-icons/bs";
import { IoEyeOffOutline } from "react-icons/io5";

const Login = () => {
  

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  

  const [passwordIcon,setPasswordIcon] = useState({});
  const navigate=useNavigate()

  const { email, password } = formData;

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const togglePassword = () => {
    setPasswordIcon(!passwordIcon);
  };

  const handleForm = (e) => {
    e.preventDefault()
    localStorage.setItem("jwt_token",JSON.stringify("xesrdt13w4e5c6rvgbfyujiokp"))
    navigate("/Dashboard")

    
  };
  return (
  <div className="h-screen w-screen flex items-center justify-center">
    <form
      onSubmit={handleForm}
      className="h-[300px] w-[300px] border-2 rounded-2xl flex flex-col items-center gap-[20px] pt-[50px]"
    >
      <h1>Login</h1>

      <div className="h-[30px] w-[200px] border-2 rounded-xl pl-2">
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={email}
          onChange={handleInput}
          className="focus:outline-none w-full h-full"
        />
      </div>

     
      <div className="h-[30px] w-[200px] border-2 rounded-xl pl-2 relative">
        <input
          type={passwordIcon ? "text" : "password"}
          placeholder="Password"
          name="password"
          value={password}
          onChange={handleInput}
          className="focus:outline-none w-full h-full"
        />

        {passwordIcon ? (
          <BsEye
            className="absolute top-[5px] right-[5px] cursor-pointer"
            onClick={togglePassword}
          />
        ) : (
           <IoEyeOffOutline
            className="absolute top-[5px] right-[5px] cursor-pointer"
            onClick={togglePassword}
          />
        )}
      </div>

      <button
        type="submit"
        className="px-7 py-2 rounded-xl bg-blue-600 text-white"
      >
        Login
      </button>
    </form>
  </div>
);
}

export default Login