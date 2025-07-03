import React, { useState } from 'react';
import { useLocation,useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/Authcontext'; 

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { login } = useAuth(); 
  const navigate = useNavigate();
  const location=useLocation();

  const from=location.state?.from|| 'blogs';

  const handleSubmit = (e) => {
    e.preventDefault();

    const isLoggedIn = login(email, password); 
    if (isLoggedIn) {
      navigate(from, { replace: true });; 
    } else {
      alert("Invalid credentials. Please try again."); 
    }
  };

  return (
    <div className='bg-slate-700 w-screen h-screen flex justify-center items-center'>
      <div className='bg-slate-600 h-150 w-150 border-2 rounded-2xl border-amber-50 flex items-center justify-center flex-col'>
        <div className='mb-20'>
          <h1 className="font-bold text-4xl text-amber-50">Login</h1>
        </div>
        <form onSubmit={handleSubmit} className='flex items-center justify-center flex-col'>
          <div className="border-2 border-amber-50 w-75 rounded-2xl">
            <input className="p-2 w-full" 
              type="text"
              id='email'
              value={email}
              placeholder="Enter your E-mail"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="border-2 border-amber-50 w-75 rounded-2xl mt-3">
            <input className="p-2 w-full"
              type="password"
              id="password"
              value={password}
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          <div className='mt-7 p-2 rounded-2xl border-amber-50 bg-slate-800 text-amber-50 hover:bg-slate-300 hover:text-slate-600 border-2 '>
            <button>Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
