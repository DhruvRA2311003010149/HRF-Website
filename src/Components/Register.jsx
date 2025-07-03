import React from "react";
import { useState } from "react";

function Register() {

    const [name,setName]=useState("");
    const [mail,setMail]=useState("");
    const [phone,setPhone]=useState("");
    const [hear,setHear]=useState("");
    

    async function handleSubmit(e) {
    e.preventDefault(); // ⛔ prevents page reload
    console.log("Form submitted:", { name, mail, phone, hear });

    try{
        const response=await axios.post("http://localhost:3000/api/register",{
            name,
            mail,
            phone,
            hear,
        });
    
    if(response.status ===201){
       alert("Thank you for registering with us!");
       setName("");
       setMail("");
       setPhone("");
       setHear("");
    }else{
        alert("Something went wrong please try again");
    }
    

  }catch(err){
     console.error(err);
     alert("Server error");

  }
}
  
     


  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Register With Us
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={name}
              onChange={(e)=>{setName(e.target.value)}}
              required
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={mail}
              onChange={(e)=>{setMail(e.target.value)}}
              required
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e)=>{setPhone(e.target.value)}}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              pattern="[0-9]{10}"
              title="Phone number must be exactly 10 digits"
              required
            />
          </div>
    
          <div>
            <label className="block text-sm font-medium text-gray-700">
              How did you hear about us?
            </label>
            <select
              name="referral"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              defaultValue=""
              value={hear}
              onChange={(e)=>{setHear(e.target.value)}}
            >
              <option value="" disabled>
                Select an option
              </option>
              <option value="social_media">Social Media</option>
              <option value="friend">Friend or Family</option>
              <option value="event">Attended an NGO Event</option>
              <option value="college">College/University</option>
              <option value="others">Others</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
