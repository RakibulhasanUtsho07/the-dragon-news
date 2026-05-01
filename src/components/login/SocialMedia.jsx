import React from 'react'
import { FaInstagram, FaTwitter } from 'react-icons/fa';
import { FaFacebook } from "react-icons/fa6";
function SocialMedia() {
  return (
    <div className="">
      <h3 className='text-2xl font-semibold mb-4'>Find Us On</h3>
      <div className='border border-gray-200'>
        <div className='w-full p-3 border border-gray-200 rounded flex gap-3 pl-5 '>
            <FaFacebook className='my-auto' />
            <span className='text-gray-500 font-medium'>FaceBook</span>
        </div>
        <div className='w-full p-3 border border-gray-200 rounded flex gap-3 pl-5 '>
            <FaTwitter className='my-auto' />
            <span className='text-gray-500 font-medium'>Twitter</span>
        </div>
        <div className='w-full p-3 border border-gray-200 rounded flex gap-3  pl-5'>
            <FaInstagram className='my-auto' />
            <span className='text-gray-500 font-medium'>Instagram</span>
        </div>
      </div>
    </div>
  )
}

export default SocialMedia
