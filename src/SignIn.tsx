


// // import React, { useEffect, useState } from 'react';
// // import { auth, provider } from './config';
// // import { signInWithPopup } from 'firebase/auth';
// // import Home from './components/Home';

// // const SignIn = () => {
// //     const [value, setValue] = useState('');

// //     const handleClick = () => {
// //         signInWithPopup(auth, provider).then((data) => {
// //             setValue(data.user.email);
// //             localStorage.setItem("email", data.user.email);
// //         });
// //     };

// //     useEffect(() => {
// //         setValue(localStorage.getItem('email') || '');
// //     }, []);

// //     return (
// //         <div>
// //             {value ? <Home /> : <button onClick={handleClick}>Sign in with Google</button>}
// //         </div>
// //     );
// // };

// // export default SignIn;

// import React, { useEffect, useState } from 'react';
// import { auth, provider } from './config'; // Config file lo already types unnai ra
// import { signInWithPopup, UserCredential } from 'firebase/auth';
// import Home from './Home';

// const SignIn: React.FC = () => {
//   const [value, setValue] = useState<string>('');

//   const handleClick = async () => {
//     try {
//       const data: UserCredential = await signInWithPopup(auth, provider);
//       const email = data.user.email || '';
//       setValue(email);
//       localStorage.setItem('email', email);
//     } catch (error) {
//       console.error('Sign-in error:', error);
//     }
//   };

//   useEffect(() => {
//     const storedEmail = localStorage.getItem('email') || '';
//     setValue(storedEmail);
//   }, []);

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
//       <div className="text-center">
//         <h1 className="text-4xl font-bold text-purple-600 mb-4 flex items-center justify-center">
//           <svg className="w-8 h-8 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
//           </svg>
//           TaskBuddy
//         </h1>
//         <p className="text-lg text-gray-600 mb-8">
//           Streamline your workflow and track progress effortlessly with our all-in-one task management app
//         </p>
//         <button
//           onClick={handleClick}
//           className="flex items-center justify-center bg-black text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-gray-800 transition duration-300"
//         >
//           <svg className="w-6 h-6 mr-2" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
//             <path fill="#4285F4" d="M24 9.5c3.5 0 6.6 1.5 8.7 3.9l6.4-6.4C35.5 3.3 30.1 1 24 1 14.6 1 6.8 7.1 3.5 15.5l7.9 6.1c2-6.1 7.6-10.6 12.6-10.6z"/>
//             <path fill="#34A853" d="M24 46c6.1 0 11.5-2.3 15.1-6.1l-7.1-5.5c-2.1 1.4-4.8 2.2-8 2.2-5 0-9.6-4.1-11.6-10.1l-7.9 6.1C6.8 40.9 14.6 46 24 46z"/>
//             <path fill="#FBBC05" d="M35.7 27.5c-.2.7-.5 1.4-.9 2l7.1 5.5c.5-.9.9-1.9 1.1-2.9.7-3.5.7-7.1 0-10.6-.2-1-.6-2-1.1-2.9l-7.1 5.5c.4.6.7 1.3.9 2z"/>
//             <path fill="#EA4335" d="M24 19.5c-2.8 0-5.3 1.5-6.6 3.9l-7.9-6.1C8.2 15.5 8 13.3 8 11c0-2.3.2-4.5.6-6.6l7.9 6.1c1.3-2.4 3.8-3.9 6.6-3.9 2.8 0 5.3 1.5 6.6 3.9l7.9-6.1c-.4 2.1-.6 4.3-.6 6.6 0 2.3.2 4.5.6 6.6l-7.9-6.1c-1.3 2.4-3.8 3.9-6.6 3.9z"/>
//           </svg>
//           Continue with Google
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SignIn;  

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, provider } from './config';
import { signInWithPopup, UserCredential } from 'firebase/auth';
import taskManagementImage from './assets/taskManagementImage.png';

const SignIn: React.FC = () => {
  const [value, setValue] = useState<string>('');
  const navigate = useNavigate();

  const handleClick = async () => {
    try {
      const data: UserCredential = await signInWithPopup(auth, provider);
      const email = data.user.email || '';
      setValue(email);
      localStorage.setItem('email', email);
      navigate('/home');
    } catch (error) {
      console.error('Sign-in error:', error);
    }
  };

  useEffect(() => {
    const storedEmail = localStorage.getItem('email') || '';
    setValue(storedEmail);
    if (storedEmail) {
      navigate('/home');
    }
  }, [navigate]);

  return (
    <div className="relative min-h-screen bg-gray-100 overflow-hidden">
      {/* Background Circles */}
      <div className="absolute inset-0 z-0">
        {/* Desktop View: Middle-Right Circle (3 Layers) */}
        <div className="hidden sm:block absolute w-[600px] h-[600px] border-2 border-[#7B1984] rounded-full opacity-10 top-[30%] right-[-100px]"></div>
        <div className="hidden sm:block absolute w-[500px] h-[500px] border-2 border-[#7B1984] rounded-full opacity-10 top-[35%] right-[-50px]"></div>
        <div className="hidden sm:block absolute w-[400px] h-[400px] border-2 border-[#7B1984] rounded-full opacity-10 top-[40%] right-[0px]"></div>

        {/* Mobile View: Circles */}
        {/* Bottom-Center Circle (Below Content, 3 Layers) */}
        <div className="sm:hidden absolute w-[200px] h-[200px] border-2 border-[#7B1984] rounded-full opacity-10 bottom-[20%] left-1/2 transform -translate-x-1/2"></div>
        <div className="sm:hidden absolute w-[150px] h-[150px] border-2 border-[#7B1984] rounded-full opacity-10 bottom-[22%] left-1/2 transform -translate-x-1/2"></div>
        <div className="sm:hidden absolute w-[100px] h-[100px] border-2 border-[#7B1984] rounded-full opacity-10 bottom-[24%] left-1/2 transform -translate-x-1/2"></div>

        {/* Top-Right Half Circle (3 Layers) */}
        <div className="sm:hidden absolute w-[200px] h-[200px] border-2 border-[#7B1984] rounded-full opacity-10 top-[-100px] right-[-100px]"></div>
        <div className="sm:hidden absolute w-[150px] h-[150px] border-2 border-[#7B1984] rounded-full opacity-10 top-[-75px] right-[-75px]"></div>
        <div className="sm:hidden absolute w-[100px] h-[100px] border-2 border-[#7B1984] rounded-full opacity-10 top-[-50px] right-[-50px]"></div>

        {/* Left Side Half Circle (Above Content, 3 Layers) */}
        <div className="sm:hidden absolute w-[200px] h-[200px] border-2 border-[#7B1984] rounded-full opacity-10 top-[20%] left-[-100px]"></div>
        <div className="sm:hidden absolute w-[150px] h-[150px] border-2 border-[#7B1984] rounded-full opacity-10 top-[22%] left-[-75px]"></div>
        <div className="sm:hidden absolute w-[100px] h-[100px] border-2 border-[#7B1984] rounded-full opacity-10 top-[24%] left-[-50px]"></div>
      </div>

      {/* Main Content */}
      <div className="relative min-h-screen flex flex-col items-center justify-center z-10">
        {/* TaskBuddy Branding */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#7B1984] flex items-center justify-center">
            <svg className="w-8 h-8 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
            </svg>
            TaskBuddy
          </h1>
          <p className="text-sm text-gray-600 mt-2">
            Streamline your workflow and track progress effortlessly with our all-in-one task management app
          </p>
        </div>

        {/* Continue with Google Button */}
        <button
          onClick={handleClick}
          className="flex items-center justify-center bg-black text-white font-semibold py-3 px-8 rounded-full shadow-md hover:bg-gray-800 transition duration-300"
        >
          <svg className="w-6 h-6 mr-2" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path fill="#4285F4" d="M24 9.5c3.5 0 6.6 1.5 8.7 3.9l6.4-6.4C35.5 3.3 30.1 1 24 1 14.6 1 6.8 7.1 3.5 15.5l7.9 6.1c2-6.1 7.6-10.6 12.6-10.6z"/>
            <path fill="#34A853" d="M24 46c6.1 0 11.5-2.3 15.1-6.1l-7.1-5.5c-2.1 1.4-4.8 2.2-8 2.2-5 0-9.6-4.1-11.6-10.1l-7.9 6.1C6.8 40.9 14.6 46 24 46z"/>
            <path fill="#FBBC05" d="M35.7 27.5c-.2.7-.5 1.4-.9 2l7.1 5.5c.5-.9.9-1.9 1.1-2.9.7-3.5.7-7.1 0-10.6-.2-1-.6-2-1.1-2.9l-7.1 5.5c.4.6.7 1.3.9 2z"/>
            <path fill="#EA4335" d="M24 19.5c-2.8 0-5.3 1.5-6.6 3.9l-7.9-6.1C8.2 15.5 8 13.3 8 11c0-2.3.2-4.5.6-6.6l7.9 6.1c1.3-2.4 3.8-3.9 6.6-3.9 2.8 0 5.3 1.5 6.6 3.9l7.9-6.1c-.4 2.1-.6 4.3-.6 6.6 0 2.3.2 4.5.6 6.6l-7.9-6.1c-1.3 2.4-3.8 3.9-6.6 3.9z"/>
          </svg>
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default SignIn;