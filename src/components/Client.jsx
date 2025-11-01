import React from "react";
import assets from "../assets/assets";
import Button from "../ui/Button";

const Client = () => {
  const carts = [
    {
      img: assets.ellipse,
      name: "Daniel Lee",
      designation: "Research Scientist ",
      desc: "As a content creator, I rely on Vivi daily for scriptwriting and editing. The built-in proofreading catches errors that even premium grammar tools miss. The human-like text quality means my audience never knows when I've had AI assistance.",
    },
    {
      img: assets.ellipse,
      name: "Daniel Lee",
      designation: "Research Scientist ",
      desc: "As a content creator, I rely on Vivi daily for scriptwriting and editing. The built-in proofreading catches errors that even premium grammar tools miss. The human-like text quality means my audience never knows when I've had AI assistance.",
    },
    {
      img: assets.ellipse,
      name: "Daniel Lee",
      designation: "Research Scientist ",
      desc: "As a content creator, I rely on Vivi daily for scriptwriting and editing. The built-in proofreading catches errors that even premium grammar tools miss. The human-like text quality means my audience never knows when I've had AI assistance.",
    },
  ];

  return  (
       <div className="w-full  relative px-4 md:px-8 md:mt-20">
      <img src={assets.bgImg3} alt="" className="absolute top-0 right-0 hidden md:block"/>
      <div className="container-custom ">
        <div className="flex flex-col items-center justify-center">
          <div>
            <p ><Button text ="⚡Client Voices"/></p>
          </div>
          <h1 className="text-3xl font-bold mt-4">
            Client <span className="gradient-custom bg-clip-text text-transparent">Feedback</span>
          </h1>
          <p className="text-md text-gray-600 text-center">
          Experience the simplicity and power of our AI assistant in just three easy steps.
          </p>
        </div>

        <div className=" grid md:grid-cols-3 gap-6 my-20">
          {
            carts.map((cart, index)=>{
              const {img, name, desc, designation}=cart;
              return(
                <div key={index} className=" rounded-md shadow-md px-4 py-6 flex flex-col items-center justify-center bg-[linear-gradient(135deg,_#EEF2FF_0%,_rgba(250,245,255,0.5)_50%,_rgba(236,254,255,0.3)_100%)] border-2 border-[#C6D2FF] hover:shadow-lg">
                <p className="text-sm">{desc}</p>
                <div className="flex items-center w-full justify-between mt-4">
                    <div>
                        <h3>{name}</h3>
                        <p>{designation}</p>
                    </div>
                    <img src={img} alt="" />
                </div>

                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
};

export default Client;
