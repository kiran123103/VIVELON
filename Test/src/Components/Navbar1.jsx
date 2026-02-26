import React, { useState } from 'react';
import { FaRegHeart } from "react-icons/fa6";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { CiSearch } from "react-icons/ci";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import { FaRegCircleUser } from "react-icons/fa6";
import { FaTruck } from "react-icons/fa";
import Logo_Vivelon from "../assets/Logo_Vivelon.avif"
 
const Navbar1 = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className='  bg-white fixed top-0 left-0 right-0 z-50 w-full'>
    
   <div className='flex justify-around  bg-green-700 py-2'> 
      <div className='  max-w-7xl flex gap-3 '>
        <div className='text-white mt-1'><FaTruck /></div>
        <div>
           <p className='text-white '>
          
        Envio Grátis a partir de €30.00</p>
        </div>
       


          
      </div>
      <div>

       {/* Desktop Menu */}
        <ul className=' md:flex  justify-center gap-10 items-center '>
          <li className=" tracking-wider text-white">
            
            Monte o seu kit personalizado</li>
          <li className=' tracking-wider text-white'>Assinatura Mensal</li>
          <li className=" tracking-wider text-white">ViveStars</li>
        </ul>
      </div>
      </div>
      
      <nav className=' max-w-7xl  mx-auto px-10 py-3 flex justify-between items-center'>
        
        

        {/* Logo */}
        <div className=''>
           <img src={Logo_Vivelon} alt="Vivelon Logo" className="h-[31px]" />
        </div>

            {/* Search */}
        <div className='hidden md:flex px-5 py-1 border-1 h-50%  border-[#d9d9d9] rounded-lg'>
          <input
            type="text"
            placeholder="Procurar products"
            className='flex-1 h-[5vh] px-3 focus:outline-none'
          />
          <button className='text-black h-10 w-10 flex justify-center items-center rounded-full text-xl'>
            <CiSearch />
          </button>
        </div>





        {/* Actions */}
        <div className='flex items-center gap-x-5'>
          {/* login */}
            <button className='text-green-800 text-2xl relative'>
            <FaRegCircleUser />
          </button>
          {/* Wishlist */}
          <button className='text-green-800 text-2xl relative'>
            <FaRegHeart />
          </button>

          {/* Cart */}
          <button className='text-green-800 text-2xl relative'>
            <HiOutlineShoppingBag />
          </button>

          {/* Hamburger for Mobile */}
          <button 
            className='text-zinc-800 text-3xl md:hidden'
            onClick={() => setShowMenu(!showMenu)}
          >
            {showMenu ? <TbMenu3 /> : <TbMenu2 />}
          </button>
        </div>




        {/* Mobile Dropdown Menu */}
        <ul
          className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg flex flex-col items-center gap-6 overflow-hidden transition-all duration-300 ${
            showMenu ? "max-h-96 py-6 opacity-100" : "max-h-0 py-0 opacity-0"
          }`}
        >
          <li  className="font-semibold">Home</li>
          <li  className="font-semibold">About us</li>
          <li className="font-semibold">Our Values</li>
          <li  className="font-semibold">Contact us</li>
        </ul>

       

      </nav>
      {/* Desktop Menu */}
        <ul className='hidden md:flex justify-center gap-10 items-center border-y border-[#d9d9d9] py-5'>

  <li className="font-semibold tracking-wider text-green-800 cursor-pointer">
    Home
  </li>

  {/* Dropdown Parent */}
  <li className="relative group font-semibold tracking-wider cursor-pointer">
    About Us

    {/* Dropdown */}
    <ul className="absolute left-0 top-full mt-3 w-48 bg-white shadow-lg rounded-md 
                   opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                   transition-all duration-300 ease-in-out">

      <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
        Our Story
      </li>

      <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
        Mission
      </li>

      <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
        Team
      </li>

    </ul>
  </li>
 {/* Dropdown Parent */}
  <li className="relative group font-semibold tracking-wider cursor-pointer">
   Our Values

    {/* Dropdown */}
    <ul className="absolute left-0 top-full mt-3 w-48 bg-white shadow-lg rounded-md 
                   opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                   transition-all duration-300 ease-in-out">

      <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
        Our Story
      </li>

      <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
        Mission
      </li>

      <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
        Team
      </li>

    </ul>
  </li>

  <li className="font-semibold tracking-wider hover:text-green-800 cursor-pointer">
    Contact Us
  </li>

</ul>
    </header>
  );
};

export default Navbar1;
