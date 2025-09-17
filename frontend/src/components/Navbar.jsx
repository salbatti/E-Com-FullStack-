import React, { useContext, useState } from 'react'
import { assets } from '../assets/frontend_assets/assets'
import { NavLink, Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const Navbar = () => {
    const [visible, setVisible] = useState(false)
    const { setShowSearch, getCartCount } = useContext(ShopContext)
    return (
        <div className='flex justify-between py-6 items-center'>
            <Link to={'/'}>
                <img src={assets.logo} alt="" className='w-36' />
            </Link>

            <ul className="lg:flex hidden items-center justify-between gap-5 py-5 ">
                <NavLink to='/' className='flex flex-col items-center group '>
                    <p>HOME</p>
                    <hr className=' w-2/4 hidden ease-out h-[1.5px] border-0 bg-gray-600' />
                </NavLink>
                <NavLink to='/collections' className='flex flex-col items-center group'>
                    <p>COLLECTION</p>
                    <hr className=' w-2/4 hidden ease-out h-[1.5px] border-0 bg-gray-600' />
                </NavLink>
                <NavLink to='/about' className='flex flex-col items-center group'>
                    <p>ABOUT</p>
                    <hr className=' w-2/4 hidden h-[1.5px] border-0 bg-gray-600' />
                </NavLink>
                <NavLink to='/contact' className='flex flex-col items-center group'>
                    <p>CONTACT</p>
                    <hr className=' w-2/4 hidden h-[1.5px] border-0 bg-gray-600' />
                </NavLink>
            </ul>

            <div className="flex  items-center gap-6">
                <img src={assets.search_icon} onClick={() => setShowSearch(true)} className='w-5 cursor-pointer' alt="" />
                <div className="group relative ">
                    <Link to={'/login'}>
                        <img src={assets.profile_icon} className='w-5 cursor-pointer' alt="" />
                    </Link>
                    <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
                        <div className="flex flex-col gap-2 bg-gray-100 w-30  p-2">
                            <p className='hover:font-semibold text-gray-600 '>My Profile</p>
                            <p className='hover:font-semibold text-gray-600'>Orders</p>
                            <p className='hover:font-semibold text-gray-600'>LogOut</p>
                        </div>
                    </div>
                </div>
                <Link to='/cart' className='relative'>
                    <img src={assets.cart_icon} alt="" className='w-5 cursor-pointer' />
                    <p className='absolute bottom-[-5px]  right-[-5px] w-4 bg-black text-amber-50 text-[8px] text-center rounded-full leading-4 aspect-square'>{getCartCount()}</p>
                </Link>
                <img src={assets.menu_icon} alt="" className='w-5 block sm:hidden  cursor-pointer' onClick={() => setVisible(true)} />
            </div>
            {visible &&
                <div className="absolute top-0 left-0 right-0 bottom-0  bg-white transition-all">
                    <div className="flex flex-col text-gray-600">
                        <div onClick={() => setVisible(false)} className="flex items-center gap-3 cursor-pointer text-gray-600 p-7">
                            <img src={assets.dropdown_icon} alt="" className='w-3 rotate-180' />
                            <p>Back</p>
                        </div>
                        <NavLink onClick={() => setVisible(false)} to='/' className='py-2 pl-6 border-b border-gray-300'>
                            Home
                        </NavLink>
                        <NavLink onClick={() => setVisible(false)} to='/collections' className='py-2 pl-6 border-b border-gray-300'>
                            Collections
                        </NavLink>
                        <NavLink onClick={() => setVisible(false)} to='/about' className='py-2 pl-6 border-b border-gray-300'>
                            About
                        </NavLink>
                        <NavLink onClick={() => setVisible(false)} to='/contact' className='py-2 pl-6 border-b border-gray-300'>
                            Contact
                        </NavLink>
                    </div>
                </div>
            }
        </div>
    )
}

export default Navbar