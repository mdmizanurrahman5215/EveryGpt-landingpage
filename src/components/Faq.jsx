import React, { useState } from "react";
import Button from "../ui/Button";
import assets from "../assets/assets";
import { FaMinus, FaPlus } from "react-icons/fa";

const Faq = () => {
  const [faqOpen, setFaqOpen] = useState(4);
  const toggleFaq = (index) => {
    setFaqOpen(faqOpen === index ? null : index);
  };
  const FAQ_DATA = [
    {
      id: 1,
      question: "What is Viloi AI?",
      answer:
        "Viloi AI is an advanced artificial intelligence platform designed to create human-like content. It helps content creators, educators, and professionals generate high-quality, authentic text that's indistinguishable from human writing.",
    },
    {
      id: 2,
      question: "How accurate is the AI Score detection?",
      answer:
        "Our AI Score detection is highly accurate, with over 99% success rate in bypassing common AI detection tools. The content generated maintains a natural human-like quality that consistently passes academic integrity checks.",
    },
    {
      id: 3,
      question: "Can Viloi AI help with bypassing AI detection?",
      answer:
        "Yes, Viloi AI is specifically designed to create content that appears completely human-written. Our technology incorporates natural language patterns, stylistic variations, and authentic human touches that make the content undetectable as AI-generated.",
    },
    {
      id: 4,
      question: "Do I need technical skills to use Viloi AI?",
      answer:
        "No, Viloi AI features an intuitive, user-friendly interface that requires no technical expertise. Simply enter your requirements, and our AI will generate high-quality content tailored to your needs, making it accessible to users of all skill levels.",
    },
    {
      id: 5,
      question: "How does the Vivi AI Assistant differ from other AI tools?",
      answer:
        "Vivi AI Assistant is designed with a unique focus on creating human-like content. Unlike other AI tools that often produce robotic or formulaic text, Vivi incorporates nuance, variance, and authentic human touches to create content that truly connects with readers.",
    },
  ];
  return (
    <div className="w-full  relative px-4 md:px-8 md:mt-20 ">
      <img
        src={assets.bgImg3}
        alt=""
        className="absolute top-0 left-0 hidden md:block"
      />
      <div className="container-custom ">
        <div className="flex flex-col items-center justify-center">
          <div>
            <p>
              <Button text="⚡FAQ" />
            </p>
          </div>
          <h1 className="text-3xl font-bold mt-4">
            Frequently Asked{" "}
            <span className="gradient-custom bg-clip-text text-transparent">
              Questions
            </span>
          </h1>
          <p className="text-md text-gray-600 text-center">
            Find answers to the most common questions about our platform and how
            it can help you succeed.
          </p>
        </div>

        <div className="my-20">
          {FAQ_DATA.map((data, index) => {
            const { id, question, answer } = data;
            return (
              <div key={index} className=" border-b border-[#686059] py-4">
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex items-center justify-between w-full "
                >
                  <span className="text-[#333333] text-md md:text-lg">{question}</span>
                  <span>{faqOpen === index ? <FaMinus /> : <FaPlus />}</span>
                </button>
                <div>
                  {faqOpen === index && (
                    <div>
                      <p className="text-md text-[#45556C]"> {answer}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="max-w-[773px] mx-auto md:px-30 flex flex-col items-center justify-center gap-4 my-20">
            <h1 className="text-center text-3xl font-bold">Ready to Experience the Future of AI <br /> Content?</h1>
            <p className="text-sm text-[#A4A0A0]">Join thousands of users who are already creating human-like content with Viloi AI.</p>
            <div className="grid grid-cols-2 gap-4 w-full">
                <button className="gradient-custom text-white px-6 py-1 rounded-full font-semibold">Get Started for Free</button>
                <button className="border px-6 py-1 rounded-full font-semibold">View Pricing</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
