import React from "react";
import assets from "../../assets/assets";
import { FaEyeSlash } from "react-icons/fa";
import { NavLink } from 'react-router-dom';

const SignUp = () => {
  return (
    <div>
      <div className="max-w-[489px]  mx-auto flex flex-col items-center  gap-6 px-6 justify-center my-20 py-10">
        <img src={assets.robot_logo} alt="" className="w-20" />
        <h1 className="text-3xl font-bold text-[#333333]">Create Your free account</h1>
        <form action="" className="flex flex-col gap-6 my-10">
          <div className="flex flex-col gap-2">
            <label htmlFor="">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              required
              className="border px-4 text-lg py-2 border-[#000000] rounded-md focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address here"
              required
              className="border px-4 text-lg py-2 border-[#000000] rounded-md focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="">Where did you hear about us? </label>
            <input
              type="option"
              name="option"
              placeholder="facebook"
              required
              className="border px-4 text-lg py-2 border-[#000000] rounded-md focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="">Password</label>
          <div className="flex items-center justify-between border px-4 rounded-md">
              <input
              type="password"
              name="passord"
              placeholder="Enter your password"
              required
              className="w-full px-4 text-lg py-2 border-[#000000] rounded-md focus:outline-none"
            />
                <FaEyeSlash />
          </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="">Confirm Password</label>
           <div className="flex items-center justify-between border px-4 rounded-md">
             <input
              type="password"
              name="repassword"
              placeholder="Enter your password again"
              required
        
              className="w-full px-4 text-lg py-2 border-[#000000] rounded-md focus:outline-none"
            />
            <FaEyeSlash />

            
           </div>
          </div>
          <div className="flex gap-2 "> 
            <input type="checkbox" name="checkbox" id="" />
            <span className="text-sm">
              I’d like to receive updates, exclusive offers, and product news
              via email.
            </span>
          </div>
          <button className="gradient-custom py-2 rounded-lg text-2xl font-bold text-white">
            Sign Up
          </button>
        </form>
        <div className="flex items-center gap-3 w-full">
          <div className="flex-1 h-[1px] bg-gray-400"></div>
          <span className="text-gray-600 text-sm font-medium">or</span>
          <div className="flex-1 h-[1px] bg-gray-400"></div>
        </div>

        <p>
          Already have an account? <span className="underline"><NavLink to="/signin">Sign in</NavLink> </span>
        </p>
        <div className="flex gap-2 items-center border w-full justify-center py-1 rounded-full border-gray-200">
          <img src={assets.google} alt="Google icon" />
          <span>Continue with Google</span>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
