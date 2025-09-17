import React from 'react'
import {assets} from '../assets/frontend_assets/assets'
// import { assets } from '../assets/frontend_assets/assets'

const Footer = () => {
  return (
    <>
    <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-25 text-sm'>
        <div>
            <img src={assets.logo} className='w-32 mb-5' alt="" />
            <p className='md:w-2/3 w-full text-gray-600'>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Adipisci est blanditiis praesentium numquam ratione! Sapiente quaerat nemo numquam vel porro.
            </p>
        </div>
        <div>
            <p className="text-xl font-medium mb-5">
                COMPANY
            </p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
           <div>
            <p className="text-xl font-medium mb-5">
                GET IN TOUCH
            </p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+1-1234567890</li>
                <li>info@abc@gmail.com</li>
               
            </ul>
        </div>
    </div>
    <div className="">
        <hr className='text-gray-300'/>
        <p className='py-5 text-sm text-center text-gray-500'>
            Copyright 2025 ©️ All rights reserved
        </p>
    </div>
  </>
  )
}

export default Footer