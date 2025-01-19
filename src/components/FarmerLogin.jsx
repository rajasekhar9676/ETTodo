import React, { useState } from 'react'
import banner1 from '../assets/banner1.jpg';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
// import {useHistory} from 'react-router-dom' ;


const Login = () => {
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const navigate = useNavigate(); 
  
// const history=useHistory()

const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post('http://localhost:5000/api/users/login', { email, password });
    
    // Store the token in localStorage
    localStorage.setItem('token', response.data.token);

    console.log(response.data);
    alert('User Login Successfully');
    navigate('/farmer-dashboard'); 
  } catch (err) {
    console.error('Error:', err.message);
    alert(err.message);
  }
};


  return (
 
<div className=' flex min-h-screen items-center justify-center bg-cover bg-center' style={{backgroundImage: `url(${banner1})`}}>
  <div className="w-full max-w-xs">
  <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4" onSubmit={handleLogin}>
    <div className="mb-4">
      <label class="block text-gray-700 text-sm font-bold mb-2" for="username">
        Email
      </label>
      <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
      id="username" type="text" 
      value={email}
      onChange={(e)=>setEmail(e.target.value)}
      placeholder="Email"/>
    </div>
    <div className="mb-6">
      <label className="block text-gray-700 text-sm font-bold mb-2" for="password">
        Password
      </label>
      <input className="shadow appearance-none border border-red-500 rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" 
      id="password" type="password" 
       value={password}
       onChange={(e)=>setPassword(e.target.value)} 
      placeholder="******************"/>
      <p className="text-red-500 text-xs italic">Please choose a password.</p>
    </div>
    <div class="flex items-center justify-between">
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
        Sign In
      </button>
      <a className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800" href="/farmer-register">
        Register
      </a>
    </div>
  </form>
  <p className="text-center text-gray-500 text-xs">
    &copy;2020 Acme Corp. All rights reserved.
  </p>
</div>
</div>
  )
}

export default Login




























