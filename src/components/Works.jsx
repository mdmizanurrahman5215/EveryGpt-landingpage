import React from 'react'
import assets from '../assets/assets';
import Button from '../ui/Button';

const Works = () => {
    const carts = [
        {
            icon : assets.wcon1,
            title : "Start a Conversation",
            desc : "Begin by typing your question or request in the chat interface. Our AI assistant is ready to help with any topic.",
        },
        {
            icon : assets.wicon2,
            title : "Get AI-Powered Responses",
            desc : "Receive intelligent, context-aware responses instantly. Our advanced AI understands your needs and provides relevant information.",
        },
        {
            icon : assets.wicon,
            title : "Achieve Your Goals",
            desc : "Whether it's completing assignments, or getting creative ideas, our AI helps you accomplish more.",
        },
    ]
  return (
      <div className="w-full  relative px-4 md:px-8 md:mt-20">
      <img src={assets.bgImg3} alt="" className="absolute top-0 right-0 hidden md:block"/>
      <div className="container-custom ">
        <div className="flex flex-col items-center justify-center">
          <div>
            <p><Button text ="⚡works"/></p>
          </div>
          <h1 className="text-3xl font-bold mt-4">
            How it <span className="gradient-custom bg-clip-text text-transparent">works</span>
          </h1>
          <p className="text-md text-gray-600 text-center">
          Experience the simplicity and power of our AI assistant in just three easy steps.
          </p>
        </div>

        <div className=" grid md:grid-cols-3 gap-6 my-20">
          {
            carts.map((cart, index)=>{
              const {icon, title, desc}=cart;
              return(
                <div key={index} className="rounded-md shadow-md px-4 py-6 flex flex-col items-center justify-center ">
                  <img src={icon} alt="" className="mb-8" />
                  <h1 className="text-lg font-bold">{title}</h1>
                  <p className="text-sm text-gray-600 text-center">{desc}</p>

                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}

export default Works