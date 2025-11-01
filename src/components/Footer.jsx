import React from 'react'
import assets from '../assets/assets'

const Footer = () => {
   
  return (
    <div  className="w-full  relative px-4 md:px-8 ">
        <div className='max-w-[1120px] mx-auto flex items-center justify-between border-t border-[#E4E7EC] py-6'>
            <img src={assets.footerImg} alt="" />
        <div  className='flex gap-6'>
            <img src={assets.instagram} alt="" />
            <img src={assets.twitter} alt="" />
            <img src={assets.instagram} alt="" />
            <img src={assets.facebook} alt="" />
            <img src={assets.youtube} alt="" />
        </div>

        </div>
    </div>
  )
}

export default Footer