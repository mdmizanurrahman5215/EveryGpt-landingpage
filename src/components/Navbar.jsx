import React, { useState } from "react";
import assets from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu =()=>{
    setMenuOpen(false)
  }
  return (
    <div className="w-full px-4 md:px-20 pt-6 sticky top-0 z-[999] bg-white">
      <img src={assets.bgimg1} alt="" className="absolute top-0 right-0 -z-20 hidden md:block" />
      <div className="container-custom flex items-center justify-between md:py-4 border border-[#B5B5B5] rounded-full px-4 py-2 md:px-10 lg:px-16 shadow-sm">
        <NavLink to="/">
          <img src={assets.robot_logo} alt="" className="cursor-pointer" />
        </NavLink>
        <ul className="hidden  md:flex items-center gap-10 uppercase">
          <NavLink to="/">
            {" "}
            <li>Home</li>
          </NavLink>
          <NavLink to="/chat-bot">
            {" "}
            <li>Chat Bot</li>
          </NavLink>
          <NavLink to="/pricing">
            {" "}
            <li>Pricing</li>
          </NavLink>
          <NavLink to="/blog">
            {" "}
            <li>Blog</li>
          </NavLink>
        </ul>
        <button className="hidden md:block px-6 py-1 rounded-full bg-gradient-to-r from-[#615FFF] to-[#AD46FF] cursor-pointer uppercase text-white">
        <Link to="/signup">  Join</Link>
        </button>
        <div onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
          {menuOpen ? (
            <IoClose className="size-8" />
          ) : (
            <GiHamburgerMenu className="size-8" />
          )}
        </div>
      </div>

      {/* mobile menu  */}
      <div>
        {menuOpen && (
          <div className="md:hidden mb-10">
            <ul className="flex flex-col items-center gap-6 pt-6 text-lg font-semibold font-serif"
          >
              <NavLink to="/">
                {" "}
                <li   onClick={closeMenu}>Home</li>
              </NavLink>
              <NavLink to="/chat-bot">
                {" "}
                <li   onClick={closeMenu}>Chat Bot</li>
              </NavLink>
              <NavLink to="/pricing">
                {" "}
                <li   onClick={closeMenu}>Pricing</li>
              </NavLink>
              <NavLink to="/blog">
                {" "}
                <li   onClick={closeMenu}>Blog</li>
              </NavLink>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
