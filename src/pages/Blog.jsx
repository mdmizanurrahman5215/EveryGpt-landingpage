import React from "react";

import assets from "../assets/assets";

const Blog = () => {
  const blogs = [
  
    {
      img: assets.blogImg,
      id: 1,
      title: "AI & Technology",
      heading: "How AI is Revolutionizing Text Humanization",
      desc: " Explore how artificial intelligence is reshaping the way we interact with and refine text, making it sound more natural and human-like.",
    },
    {
      img: assets.blogImg,
      id: 2,
      title: "AI & Technology",
      heading: "How AI is Revolutionizing Text Humanization",
      desc: " Explore how artificial intelligence is reshaping the way we interact with and refine text, making it sound more natural and human-like.",
    },
    {
      img: assets.blogImg,
      id: 3,
      title: "AI & Technology",
      heading: "How AI is Revolutionizing Text Humanization",
      desc: " Explore how artificial intelligence is reshaping the way we interact with and refine text, making it sound more natural and human-like.",
    },
    {
      img: assets.blogImg,
      id: 4,
      title: "AI & Technology",
      heading: "How AI is Revolutionizing Text Humanization",
      desc: " Explore how artificial intelligence is reshaping the way we interact with and refine text, making it sound more natural and human-like.",
    },
    {
      img: assets.blogImg,
      id: 5,
      title: "AI & Technology",
      heading: "How AI is Revolutionizing Text Humanization",
      desc: " Explore how artificial intelligence is reshaping the way we interact with and refine text, making it sound more natural and human-like.",
    },
    {
      img: assets.blogImg,
      id: 6,
      title: "AI & Technology",
      heading: "How AI is Revolutionizing Text Humanization",
      desc: " Explore how artificial intelligence is reshaping the way we interact with and refine text, making it sound more natural and human-like.",
    },
    {
      img: assets.blogImg,
      id: 7,
      title: "AI & Technology",
      heading: "How AI is Revolutionizing Text Humanization",
      desc: " Explore how artificial intelligence is reshaping the way we interact with and refine text, making it sound more natural and human-like.",
    },
    {
      img: assets.blogImg,
      id: 8,
      title: "AI & Technology",
      heading: "How AI is Revolutionizing Text Humanization",
      desc: " Explore how artificial intelligence is reshaping the way we interact with and refine text, making it sound more natural and human-like.",
    },
    {
      img: assets.blogImg,
      id: 9,
      title: "AI & Technology",
      heading: "How AI is Revolutionizing Text Humanization",
      desc: " Explore how artificial intelligence is reshaping the way we interact with and refine text, making it sound more natural and human-like.",
    },
  ];
  return (
    <div  className="w-full  relative px-4 md:px-8 ">
      <div className="container-custom my-20 flex flex-col items-center justify-center gap-6">
        <h1 className="text-4xl font-bold">Explore Our Blog</h1>
        <p>Dive into informative articles, expert opinions, and updates on all things AI and learning.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {
            blogs.map((blog, index)=>{
              const {img, id, title, desc, heading}=blog
              return (
                <div key={index} className=" border px-4 py-6 flex flex-col gap-4 border-[#EBEBEB] shadow-md rounded-lg">
                  <img src={img} alt="" />
                  <p className="text-sm text-[#12232B]">{title}</p>
                  <h3 className="text-lg font-semibold">{heading}</h3>
                  <p className="text-sm text-[#333333]">{desc}</p>

                </div>
              )
            })
          }
        </div>
        <button className="gradient-custom text-white font-semibold px-20 py-1 rounded-full">Load More</button>
      </div>
    </div>
  )
};

export default Blog;
