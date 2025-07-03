import React, { useEffect, useState } from "react";
import logo from "../../assets/HRF-Logo.png";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className={`flex h-20 w-full fixed top-0 z-50 transition-all duration-500
          ${isScrolled ? "bg-[#FFFFFF] shadow-lg" : "bg-transparent"}`}
      >
        <div className="flex justify-center items-center mr-20 ml-25">
          <div
            className="border-2 border-fuchsia-400 h-18 w-18 mr-18 ml-35 bg-cover bg-center rounded-full"
            style={{ backgroundImage: `url(${logo})` }}
          ></div>
        </div>

        <div className="flex justify-center items-center">
          <button
            onClick={() => navigate("/")}
            className={`mr-4 text-lg font-semibold tracking-wide px-4 py-2 rounded-md transition-all duration-300 ease-in-out cursor-pointer  ${
              isScrolled
                ? "text-gray-700 hover:bg-gray-200 hover:text-gray-900"
                : "text-white hover:bg-white/20 hover:text-white"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => navigate("/about")}
            className={`mr-4 text-lg font-semibold tracking-wide px-4 py-2 rounded-md transition-all duration-300 ease-in-out cursor-pointer bg-gray-200 ${
              isScrolled
                ? "text-gray-700 hover:bg-gray-200 hover:text-gray-900"
                : "text-graay-800 hover:bg-white/20 hover:text-white"
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => navigate("/blogs")}
            className={`mr-4 text-lg font-semibold tracking-wide px-4 py-2 rounded-md transition-all duration-300 ease-in-out cursor-pointer ${
              isScrolled
                ? "text-gray-700 hover:bg-gray-200 hover:text-gray-900"
                : "text-white hover:bg-white/20 hover:text-white"
            }`}
          >
            Blog
          </button>
          <button
            onClick={() => navigate("/teams")}
            className={`mr-4 text-lg font-semibold tracking-wide px-4 py-2 rounded-md transition-all duration-300 ease-in-out cursor-pointer ${
              isScrolled
                ? "text-gray-700 hover:bg-gray-200 hover:text-gray-900"
                : "text-white hover:bg-white/20 hover:text-white"
            }`}
          >
            Our Team
          </button>
          <button
            onClick={()=>{navigate('/events')}}
            className={`mr-4 text-lg font-semibold tracking-wide px-4 py-2 rounded-md transition-all duration-300 ease-in-out cursor-pointer ${
              isScrolled
                ? "text-gray-700 hover:bg-gray-200 hover:text-gray-900"
                : "text-white hover:bg-white/20 hover:text-white"
            }`}
          >
            Events
          </button>
          <button
            
            className={`mr-4 text-lg font-semibold tracking-wide px-4 py-2 rounded-md transition-all duration-300 ease-in-out cursor-pointer ${
              isScrolled
                ? "text-gray-700 hover:bg-gray-200 hover:text-gray-900"
                : "text-white hover:bg-white/20 hover:text-white"
            }`}
          >
            Donate
          </button>
          
          <button onClick={()=>{navigate('/register')}} 
                  className="font-semibold ml-40  p-4 bg-pink-400 text-amber-50 rounded-xl hover:bg-pink-600 " >
            Register With Us
          </button>
        </div>
        
      </div>
    </>
  );
}

export default Header;
