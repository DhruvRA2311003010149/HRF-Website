import React from "react";
import { useNavigate } from "react-router-dom";
import NewsletterForm from '../NewsletterForm'
import Terms from '../Terms'

function Footer() {
  const navigate = useNavigate();
  return (
    <>
      <Terms/>
      <div className="h-70 w-full  flex justify-center items-center bg-[#FF7F81] ">
        <div className="h-60 w-60  mr-10 flex flex-col text-center mt-20.5">
          <div className="mb-5">
            <p className="font-semibold text-[#FFFFFF]">Menu & Links</p>
          </div>
          <button onClick={()=>navigate('/about')} className="hover:underline text-[#FFFFFF]">About Us</button>
          <button onClick={()=>navigate('/teams')} className="hover:underline text-[#FFFFFF]">Our Team </button>
          <button onClick={()=>navigate('/blogs')} className="hover:underline text-[#FFFFFF]">Blogs</button>
          <button onClick={()=>navigate('/events')} className="hover:underline text-[#FFFFFF]">Events</button>
        </div>
        <div className="h-60 w-60  mr-10 flex flex-col text-center mt-20.5">
          <div className="mb-4 font-semibold text-[#FFFFFF]">
            <p>Contacts</p>
          </div>
          <div>
            <p className="text-[#FFFFFF]">+91 2222111133</p>
          </div>
          <div>
            <p className="text-[#FFFFFF]">+91 3334445556</p>
          </div>
        </div>
        <div className="h-60 w-60  mr-10 text-center mt-20.5">
          <div>
            <p className="font-semibold mb-4 text-[#FFFFFF]">Address</p>
          </div>
          <div>
            <p className="text-[#FFFFFF]">Hyderabad</p>
          </div>
          <div>
            <p className="text-[#FFFFFF]">Bangalore</p>
          </div>
        </div>
        <div className="h-60 w-60 flex flex-col items-center  gap-4 mt-20.5">
          <div>
            <p className="font-semibold text-[#FFFFFF]">Our social handles</p>
          </div>
          <div className="flex gap-4 text-2xl text-[#FFFFFF]">
            <a
              href="https://www.instagram.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram hover:text-pink-500"></i>
            </a>
            <a
              href="https://www.facebook.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-facebook hover:text-blue-600"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-linkedin hover:text-blue-800"></i>
            </a>
          </div>
        </div>
        <div className="h-60 w-60 flex flex-col items-center  gap-4 text-[#FFFFFF] font-semibold mt-20.5 "><button onClick={()=>{navigate('/faq')}} className="hover:underline">FAQs</button></div>
        
      </div>
      <div className=''>
        <NewsletterForm/>
      </div>
      <div className="text-center py-4 bg-[#f48db4] text-[#FFFFFF] "><p>&copy; {new Date().getFullYear()} Happiness Routes Foundation. All rights reserved.</p></div>
      
    </>
  );
}

export default Footer;
