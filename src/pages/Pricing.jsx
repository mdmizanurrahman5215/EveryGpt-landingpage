import React from 'react'
import assets from '../assets/assets';
import Button from '../ui/Button';


const Pricing = () => {
  return (
   <div className="w-full  relative px-4 md:px-8 mt-20">
      <img src={assets.bgImg3} alt="" className="absolute top-0 left-0 hidden md:block"/>
      <div className="container-custom ">
        <div className="flex flex-col items-center justify-center">
          <div>
            <p><Button text ="⚡Pricing"/></p>
          </div>
          <h1 className="text-3xl font-bold mt-4">
            How it <span className="gradient-custom bg-clip-text text-transparent">works</span>
          </h1>
          <p className="text-md text-gray-600 text-center">
          Experience the simplicity and power of our AI assistant in just three easy steps.
          </p>
        </div>

       <div className='grid md:grid-cols-2 gap-10 md:gap-6 my-20 '>
        {/* left part  */}
        <div className='flex flex-col gap-6 p-8 rounded-md border-2 border-[#C6D2FF] shadow-lg'>

        <div >
            <h3 className='text-2xl font-bold'>Prompter Free</h3>
          <p className='text-sm text-gray-600'>Explore AI with limited daily access — perfect for testing </p>
        </div>

        <div>
            <h3 className='text-3xl font-bold'>Free</h3>
          <p  className='text-sm text-gray-600'>No credit card required</p>
        </div>

        <div className='flex gap-2'>
         <div className=' w-5 h-5 border rounded-full  bg-gray-500  text-white flex items-center justify-center'>✓</div>
          <div className=''>
            <h3 className='text-lg font-semibold '>10 daily prompt generations</h3>
            <p className='text-[#45556C]'>Generated with quick prompt or the builder</p>
          </div>
        </div>
        <div className='flex gap-2 '>
           <div className=' w-5 h-5 border rounded-full bg-gray-500  text-white flex items-center justify-center'>✓</div>
          <div>
            <h3 className='text-lg font-semibold'>Standard intelligence model</h3>
            <p className='text-[#45556C]'>Generate prompts with standard complexity</p>
          </div>
        </div>
        <div className='flex gap-2 '>
           <div className=' w-5 h-5 border rounded-full bg-gray-500  text-white flex items-center justify-center'>✓</div>
          <div>
            <h3 className='text-lg font-semibold'>Base context only</h3>
            <p className='text-[#45556C]'>Add personal details to guide prompter</p>
          </div>
        </div>
        <div className='flex gap-2 '>
           <div className=' w-5 h-5 border rounded-full bg-gray-500  text-white flex items-center justify-center'>✓</div>
          <div>
            <h3 className='text-lg font-semibold'>Standard templates</h3>
            <p className='text-[#45556C]'>Access to basic prompt templates</p>
          </div>
        </div>
        <div className='flex gap-2 '>
           <div className=' w-5 h-5 border rounded-full bg-gray-500  text-white flex items-center justify-center'>✓</div>
          <div>
            <h3 className='text-lg font-semibold'>Save your best prompt creations</h3>
            <p className='text-[#45556C]'>Easily access all of your best prompts</p>
          </div>
        </div>
         <button className='bg-[#F1F5F9] w-full rounded-lg py-2 font-semibold'>
           Get Started Free
         </button>

        </div>
      {/* right part  */}
        <div className='flex flex-col gap-6 bg-[linear-gradient(135deg,_#EEF2FF_0%,_rgba(250,245,255,0.5)_50%,_rgba(236,254,255,0.3)_100%)] p-8 rounded-md border-2 border-[#C6D2FF] relative shadow-lg'>
            <div className='gradient-custom absolute px-6 py-1 rounded-full left-1/2 -translate-x-1/2 -top-[16px] text-white font-semibold'>
    Popular
  </div>

        <div >
            <h3 className='text-2xl font-bold'>Prompter Free</h3>
          <p className='text-sm text-gray-600'>Explore AI with limited daily access — perfect for testing </p>
        </div>

        <div>
            <h3 className='text-3xl font-bold'>Free</h3>
          <p  className='text-sm text-gray-600'>No credit card required</p>
        </div>

        <div className='flex gap-2 '>
         <div className=' w-5 h-5 border rounded-full gradient-custom  text-white flex items-center justify-center'>✓</div>
          <div >
            <h3 className='text-lg font-semibold'>10 daily prompt generations</h3>
            <p className='text-[#45556C]'>Generated with quick prompt or the builder</p>
          </div>
        </div>
        <div className='flex gap-2 '>
           <div className=' w-5 h-5 border rounded-full gradient-custom  text-white flex items-center justify-center'>✓</div>
          <div>
            <h3 className='text-lg font-semibold'>Standard intelligence model</h3>
            <p className='text-[#45556C]'>Generate prompts with standard complexity</p>
          </div>
        </div>
        <div className='flex gap-2 '>
           <div className=' w-5 h-5 border rounded-full gradient-custom  text-white flex items-center justify-center'>✓</div>
          <div>
            <h3 className='text-lg font-semibold'>Base context only</h3>
            <p className='text-[#45556C]'>Add personal details to guide prompter</p>
          </div>
        </div>
        <div className='flex gap-2 '>
           <div className=' w-5 h-5 border rounded-full gradient-custom  text-white flex items-center justify-center'>✓</div>
          <div>
            <h3 className='text-lg font-semibold'>Standard templates</h3>
            <p className='text-[#45556C]'>Access to basic prompt templates</p>
          </div>
        </div>
        <div className='flex gap-2 '>
           <div className=' w-5 h-5 border rounded-full gradient-custom  text-white flex items-center justify-center'>✓</div>
          <div>
            <h3 className='text-lg font-semibold'>Save your best prompt creations</h3>
            <p className='text-[#45556C]'>Easily access all of your best prompts</p>
          </div>
        </div>
         <button className='gradient-custom w-full rounded-lg py-2 font-semibold text-white'>
           Get Prompter Pro
         </button>

        </div>

       </div>
      </div>
    </div>
  )
}

export default Pricing