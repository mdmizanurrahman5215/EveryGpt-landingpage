import React from "react";
import assets from "../assets/assets";
import Button from "../ui/Button";
import Test from "./Test";

const Feature = () => {
  const carts1 = [
    {
      icon: assets.Ficon,
      title: "Undetectable AI Writing",
      desc: " Create human-like content with 0% AI detection score on academic integrity checks.",
    },
    {
      icon: assets.Ficon2,
      title: "Smart Research Assistant",
      desc: " Access web search, PDF analysis, and solve complex problems with detailed explanations.",
    },
    {
      icon: assets.Ficon1,
      title: "Creative & Technical Expert",
      desc: "Optimize code, and get guidance for creative and technical projects.",
    },
  ];
  const carts2 = [
    {
      icon: assets.Ficon4,
      title: "Real-Time Conversations",
      desc: "Engage with users instantly, providing accurate responses and solutions in real-time.",
    },
    {
      icon: assets.Ficon3,
      title: "Personalized Interactions",
      desc: " Tailor responses based on user preferences, history, and context for customized experience.",
    },
  ];
  return (
    <div className="w-full  relative px-4 md:px-8 ">
      <img
        src={assets.bgImg3}
        alt=""
        className="absolute top-0 right-0 hidden md:block"
      />
      <div className="container-custom ">
        <div className="flex flex-col items-center justify-center">
          <div>
            <p>
              <Button text="⚡Features" />
            </p>
          </div>
          <h1 className="text-3xl font-bold mt-4">
            Powerful{" "}
            <span className="gradient-custom bg-clip-text text-transparent">
              AI Features
            </span>
          </h1>
          <p className="text-md text-gray-600 text-center">
            Discover the advanced capabilities of our Al assistant that help you
            work smarter, create better content, and solve complex problems.
          </p>
        </div>

       <div className="flex flex-col gap-6 my-20">
         <div className=" grid md:grid-cols-3 gap-6 ">
          {carts1.map((cart, index) => {
            const { icon, title, desc } = cart;
            return (
              <div
                key={index}
                className="bg-[#F0F0F0] rounded-md shadow-md px-4 py-6"
              >
                <img src={icon} alt="" className="mb-8" />
                <h1 className="text-lg font-bold">{title}</h1>
                <p className="text-sm text-gray-600">{desc}</p>
              </div>
            );
          })}
        </div>
        <div className="grid md:grid-cols-2 gap-6 md:px-40">
          {carts2.map((cart, index) => {
            const { icon, title, desc } = cart;
            return (
              <div
                key={index}
                className="bg-[#F0F0F0] rounded-md shadow-md px-4 py-6 col-span-1/4"
              >
                <img src={icon} alt="" className="mb-8" />
                <h1 className="text-lg font-bold">{title}</h1>
                <p className="text-sm text-gray-600">{desc}</p>
              </div>
            );
          })}
        </div>
       </div>
      </div>
      
    </div>
  );
};

export default Feature;
