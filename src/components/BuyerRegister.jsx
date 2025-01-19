// BuyerRegister.js
import React, { useState } from 'react';
import axios from 'axios';
import {BASE_URL} from '../constants'

const BuyerRegister = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phoneNumber: '',
        password: '',
        address: '',
        businessType: '',
        preferredProducts: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            const response = await axios.post(`http://localhost:5000/api/buyers/register`, formData);
            setSuccess('Registration successful!');
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <form className="bg-white p-6 rounded shadow-md w-full max-w-md" onSubmit={handleSubmit}>
                <h2 className="text-2xl font-bold mb-6">Buyer Registration</h2>
                {error && <div className="text-red-500 mb-4">{error}</div>}
                {success && <div className="text-green-500 mb-4">{success}</div>}
                {['name', 'email', 'phoneNumber', 'password', 'address'].map((field) => (
                    <div key={field} className="mb-4">
                        <label className="block text-gray-700 mb-2 capitalize" htmlFor={field}>{field}</label>
                        <input
                            type={field === 'password' ? 'password' : 'text'}
                            id={field}
                            name={field}
                            value={formData[field]}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-indigo-500"
                            required
                        />
                    </div>
                ))}

                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Business Type</label>
                    <input
                        type="text"
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                        placeholder="E.g., Retail, Wholesale"
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-indigo-500"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Preferred Products</label>
                    <input
                        type="text"
                        name="preferredProducts"
                        value={formData.preferredProducts}
                        onChange={handleChange}
                        placeholder="E.g., Electronics, Clothing"
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-indigo-500"
                    />
                </div>

                <button type="submit" className="w-full bg-indigo-500 text-white py-2 rounded hover:bg-indigo-600">Register</button>
                <p className='text-gray-400'>Already Have an Account?
              <a className='text-blue-500 underline cursor-pointer' href='/buyer-login'> Login</a>
               </p>
            </form>
        </div>
    );
};

export default BuyerRegister;





