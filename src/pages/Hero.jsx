import React from "react";
import assets from "../assets/assets";
import { IoIosSearch } from "react-icons/io";

const Hero = () => {
  const logos = [
    {
      icon: assets.icon,
    },
    {
      icon: assets.icon1,
    },
    {
      icon: assets.icon2,
    },
    {
      icon: assets.icon3,
    },
    {
      icon: assets.icon4,
    },
    {
      icon: assets.icon5,
    },
    {
      icon: assets.icon6,
    },
    {
      icon: assets.icon7,
    },
    {
      icon: assets.icon8,
    },
    {
      icon: assets.icon9,
    },
    {
      icon: assets.icon10,
    },
  ];
  return (
    <div className="w-full relative px-4 md:px-8 mb-20">
      <img
        src={assets.bgimg2}
        alt=""
        className="absolute left-0 bottom-0 hidden md:block"
      />
      <div className="container-custom mt-20 flex flex-col items-center justify-center">
        <div className="p-[2px] rounded-lg bg-gradient-to-r from-[#615FFF] to-[#AD46FF]  w-1/2">
          <div className="flex items-center px-4 py-2 bg-white rounded-lg">
            <IoIosSearch className="size-6" />
            <input
              type="text"
              placeholder="Ask anything"
              className="w-full focus:outline-none px-2 bg-transparent"
            />
            <img src={assets.vector} alt="" />
          </div>
        </div>

        <div className="flex flex-col items-center relative gap-6 md:gap-8 mt-10 md:mt-20 lg:mt-30">
          <img
            src={assets.star}
            alt=""
            className="absolute -top-10 right-40 hidden md:block"
          />
          <div className="flex">
            <img src={assets.Smstart} alt="" />
            <p className=" bg-gradient-to-r from-[#615FFF] to-[#AD46FF] text-md font-semibold tracking-widest bg-clip-text text-transparent uppercase">
              weclome to everygpt
            </p>
          </div>
          <h1 className="text-4xl font-bold">
            The Future of AI, <br /> All in One Platform
          </h1>
          <p className="text-sm text-gray-600 text-center">
            EveryGPT.ai is the next-generation AI assistant platform, designed
            to empower developers, creators, educators, and businesses with
            seamless access to the most advanced language models, voice
            capabilities, and productivity tools.{" "}
          </p>
          <button className="gradient-custom px-10 py-2 text-white rounded-md">
            Try for free now
          </button>
        </div>
        <div className="my-10 md:my-15">
          <p className="text-center mb-6 text-md text-gray-600">
            Switch Between Models Instantly
          </p>
          <div className="grid grid-cols-6 gap-y-6 gap-x-4 md:grid-cols-11  md:gap-6 lg:gap-10">
            {logos.map((logo, index) => {
              return <img src={logo.icon} alt="" key={index} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
