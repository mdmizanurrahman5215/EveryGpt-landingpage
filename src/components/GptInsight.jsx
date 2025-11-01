import React from "react";
import assets from "../assets/assets";
import Button from "../ui/Button";

const GptInsight = () => {
  return (
    <div className="w-full relative px-4 md:px-8 my-20">
      <img
        src={assets.bgImg3}
        alt=""
        className="absolute top-0 left-0 hidden md:block"
      />
      <div className="container-custom mb-20 ">
        <div className="flex flex-col items-center justify-center">
          <div>
            <p>
              <Button text="⚡GptInsights" />
            </p>
          </div>
          <h1 className="text-2xl font-bold mt-4">
            Revolutionizing Learning with AI
          </h1>
          <p className="text-md text-gray-600 text-center">
            Discover the advanced capabilities of our Al assistant that help you
            work smarter, create better content, and solve complex problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-center">
         <div>
             <img src={assets.rectangle} alt="" className="object-center mx-auto "/>
         </div>
          <div className="flex flex-col gap-4">
            <p>
              Leveraging GPT technology, our platform provides personalized,
              real-time assistance. Get instant feedback and tailored resources
              to enhance your learning experience.
            </p>
              <div className="flex flex-col">
              <div className="gradient-custom inline-block gap-2 p-[2px] rounded-full mb-2 w-fit">
                <div className="items-center  rounded-full px-3 py-2 inline-flex bg-white">
                  <img
                    src={assets.checkCircle}
                    alt="check"
                    className="w-5 h-5"
                  />
                  <p className="text-sm font-medium text-gray-700 ml-2 ">
                    AI-Powered Conversations
                  </p>
                </div>
              </div>
        

             <div className="gradient-custom inline-flex gap-2 p-[2px] rounded-full mb-2 w-fit">
                <div className="flex items-center bg-white rounded-full px-3 py-2">
                  <img
                    src={assets.checkCircle}
                    alt="check"
                    className="w-5 h-5"
                  />
                  <p className="text-sm font-medium text-gray-700 ml-2">
                  Personalized Learning Paths
                  </p>
                </div>
              </div>
              <div className="gradient-custom inline-flex gap-2 p-[2px] rounded-full w-fit">
                <div className="flex items-center bg-white rounded-full px-3 py-2">
                  <img
                    src={assets.checkCircle}
                    alt="check"
                    className="w-5 h-5"
                  />
                  <p className="text-sm font-medium text-gray-700 ml-2">
                  Instant Feedback & Guidance
                  </p>
                </div>
              </div>
          
           
            </div>
             <button className="gradient-custom px-10 py-2 text-white rounded-md w-50">
              Try for free now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GptInsight;
