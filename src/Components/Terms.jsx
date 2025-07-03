import React from 'react'
import { useNavigate } from 'react-router-dom'

function Terms() {
    const navigate=useNavigate();
  return (
    <>
    <div className='h-[70px] w-full flex justify-center items-center bg-[#9fd3c7]'>
        <div className="mr-60">
            <button onClick={()=>{navigate('/termspage')}} className='text-[#FFFFFF] underline'>Terms and Conditions</button>

        </div>

        <div>
            <button onClick={()=>{navigate('/privacypage')}} className='text-[#FFFFFF] underline' >Privacy Policy</button>

        </div>

    </div>
    </>
  )
}

export default Terms
