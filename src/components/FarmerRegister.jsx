import React,{useState,useEffect} from 'react'
import banner1 from '../assets/banner1.jpg';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

const FarmerRegister = () => {
const [name,setName]=useState('')
const [email,setEmail]=useState('');
const [phoneNumber,setPhoneNumber]=useState('');
const [password,setPassword]=useState('');
const [address,setAddress]=useState('');
const [cropsGrown,setCropsGrown]=useState('')
const [organicCertification,setOrganicCertification]=useState('')
const navigate=useNavigate();

const handleRegister= async(e)=>{
    e.preventDefault()
    try{
      const response=await axios.post('http://localhost:5000/api/users/register',{name,email,phoneNumber,password,address,cropsGrown,organicCertification, })
      console.log('User Registred succefully',response.data)
    alert('User Registred successfully')
    navigate('/farmer-login') 
    }
    catch(err){
      console.log(err)
      alert(err.message)
    }
    
  }


  return (
    <div className=' flex min-h-screen bg-cover bg-center items-center justify-center' style={{backgroundImage: `url(${banner1})`}}>
      {/* <h1 className='text-2xl '>Register</h1> */}
      <div className=' w-full max-w-sm m-3'>
        <div className='bg-white shadow-lg px-8 pt-5 pb-8 mb-6'>
          <h2 className='text-2xl font-semibold mb-8'>Register</h2>
          <form onSubmit={handleRegister}>


            <div className='mb-4'>
            <label className='text-start' for='name'>Name</label>
            <input className='border-gray-400 shadow appearance-none border rounded w-full focus:outline-none leading-tight focus:shadow-outline py-2 px-3' 
            type='text' id='email' 
            value={name}
            onChange={(e)=>setName(e.target.value)}
            placeholder='Name'/>
            </div>
           
            <div className='mb-4'>
            <label className='text-start' for='email'>Email</label>
            <input className='border-gray-400 shadow appearance-none border rounded w-full focus:outline-none leading-tight focus:shadow-outline py-2 px-3' 
            type='text' id='email' 
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            placeholder='Email'/>
            </div>

            <div className='mb-4'>
            <label className='text-start' for='number'>Phone Number</label>
            <input className='border-gray-400 shadow appearance-none border rounded w-full focus:outline-none leading-tight focus:shadow-outline py-2 px-3' 
            type='text' id='number' 
            value={phoneNumber}
            onChange={(e)=>setPhoneNumber(e.target.value)}
            placeholder='Mobile Number'/>
            </div>
            <div className='mb-4'>
            <label className='text-start' for='password'>Password</label>
            <input className='border-gray-400 shadow appearance-none border rounded w-full focus:outline-none leading-tight focus:shadow-outline py-2 px-3' 
            type='Password' id='password' 
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            placeholder='password'/>
            </div>
            <div className='mb-4'>
            <label className='text-start' for='address'>Address</label>
            <input className='border-gray-400 shadow appearance-none border rounded w-full focus:outline-none leading-tight focus:shadow-outline py-2 px-3' 
            type='text' id='address' 
            value={address}
            onChange={(e)=>setAddress(e.target.value)}
            placeholder='Address'/>
            </div>  <div className='mb-4'>
            <label className='text-start' for='address'>CropsGrown</label>
            <input className='border-gray-400 shadow appearance-none border rounded w-full focus:outline-none leading-tight focus:shadow-outline py-2 px-3' 
            type='text' id='address' 
            value={cropsGrown}
            onChange={(e)=>setCropsGrown(e.target.value)}
            placeholder='Types of crops'/>
            </div>
            <div className="mb-4">
  <label className="text-start" htmlFor="organicCertification">
    Organic Certification
  </label>
  <select
    className="border-gray-400 shadow appearance-none border rounded w-full focus:outline-none leading-tight focus:shadow-outline py-2 px-3"
    id="organicCertification"
    value={organicCertification}
    onChange={(e) => setOrganicCertification(e.target.value)}
  >
    <option value="">Select an option</option>
    <option value="true">Yes</option>
    <option value="false">No</option>
  </select>
</div>

            <button className='bg-blue-500 px-3 py-2 rounded text-white' >Register</button>
            <p className='text-gray-400'>Already Have an Account?
              <a className='text-blue-500 underline cursor-pointer' href='/farmer-login'> Login</a>
               </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default FarmerRegister

