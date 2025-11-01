import React from "react";
import { NavLink } from "react-router-dom";
import assets from "../../assets/assets";
import { FaEyeSlash } from "react-icons/fa";

const NewPassword = () => {
  return (
    <div>
      <div className="max-w-[489px] mx-auto flex flex-col items-center  gap-6 px-6 justify-center my-20 py-10">
        <img src={assets.robot_logo} alt="" className="w-20" />
        <h1 className="text-2xl font-semibold">Enter new password</h1>
        <form action="" className="w-full flex flex-col gap-4">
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

          <NavLink to="/">
            {" "}
            <button className="gradient-custom py-2 rounded-lg text-2xl font-bold text-white w-full">
              Submit
            </button>
          </NavLink>
        </form>
      </div>
    </div>
  );
};

export default NewPassword;
