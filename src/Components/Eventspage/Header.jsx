import React from "react";
import logo from "../../assets/HRF-Logo.png"; // ✅ Import the logo image
import {useNavigate} from 'react-router-dom'

function Header() {
  const navigate=useNavigate();
  return (
    <>
      <div className="flex bg-[#FFFFFF] h-20 w-full shadow-lg fixed top-0 z-50">
        <div className="flex justify-center items-center mr-20 ml-25">
          <div
            className="border-2 border-fuchsia-400 h-18 w-18 mr-15 ml-35 bg-cover bg-center rounded-full"
            style={{ backgroundImage: `url(${logo})` }}
          >
          </div>
        </div>
        <div className="flex justify-center items-center">
          <button onClick={()=>{navigate('/')}} className="mr-4 text-gray-700 text-lg font-semibold tracking-wide px-4 py-2 rounded-md hover:bg-gray-200 hover:text-gray-900 hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer">
            Home
          </button>
          <button onClick={()=>{navigate('/about')}} className="mr-4 text-gray-700 text-lg font-semibold tracking-wide px-4 py-2 rounded-md hover:bg-gray-200 hover:text-gray-900 hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer">
            About Us
          </button>
          <button onClick={()=>{navigate('/blogs')}} className="mr-4 text-gray-700 text-lg font-semibold tracking-wide px-4 py-2 rounded-md hover:bg-gray-200 hover:text-gray-900 hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer">
            Blog
          </button>
          <button onClick={()=>{navigate('/teams')}} className="mr-4 text-gray-700 text-lg font-semibold tracking-wide px-4 py-2 rounded-md hover:bg-gray-200 hover:text-gray-900 hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer ">
            Our Team
          </button>
          <button onClick={()=>{navigate('/events')}} className="mr-4 text-gray-700 text-lg font-semibold tracking-wide px-4 py-2 rounded-md hover:bg-gray-200 hover:text-gray-900 hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer bg-gray-300">
            Events
          </button>
          <button className="mr-4 text-gray-700 text-lg font-semibold tracking-wide px-4 py-2 rounded-md hover:bg-gray-200 hover:text-gray-900 hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer">
            Donate
          </button>
          <button onClick={()=>{navigate('/register')}} className="font-semibold ml-40  p-4 bg-pink-400 text-amber-50 rounded-xl hover:bg-pink-600 " >
            Register With Us
          </button>
        </div>
      </div>
    </>
  );
}

export default Header;
