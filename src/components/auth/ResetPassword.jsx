import React from "react";
import assets from "../../assets/assets";
import { NavLink } from "react-router-dom";

const ResetPassword = () => {
  return (
    <div>
      <div className="max-w-[489px] mx-auto flex flex-col items-center  gap-6 px-6 justify-center my-20 py-10">
        <img src={assets.robot_logo} alt="" className="w-20"/>
        <h1 className="text-2xl font-semibold">Reset your password</h1>
        <form action="" className="w-full ">
          <div className="flex flex-col gap-2 mb-10">
            <label htmlFor="">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="email address"
              required
              className="border px-4 text-lg py-2 border-[#000000] rounded-md focus:outline-none"
            />
          </div>
        <NavLink to="/verify-code">  <button className="gradient-custom py-2 rounded-lg text-2xl font-bold text-white w-full">
       Reset Password
          </button></NavLink>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
