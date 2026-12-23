import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import CodeMetricsLogo from '../components/Logo';
import {toast} from 'sonner';
const link = import.meta.env.VITE_BACKEND_LINK;

export default function AuthPages() {
   const [isLogin, setIsLogin] = useState(true);
   const [showPassword, setShowPassword] = useState(false);
   const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
   const [name, setName] = useState('');
   const [handle, setHandle] = useState('')
   const [loading, setLoading] = useState(false);
   const navigate = useNavigate();

   const toggleAuthMode = () => {
      setIsLogin(!isLogin);
      setEmail('');
      setPassword('');
      setName('');
      setShowPassword(false);
      setHandle('');
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);

      try {
         const body = isLogin? {email, password} : {email, password, name, handle};
         const state = isLogin? 'login' : 'register';
         const response = await axios.post(`${link}/api/auth/${state}`, body);

         localStorage.setItem("name", response.data.user.name);
         localStorage.setItem("handle", response.data.user.handle);
         localStorage.setItem("token", response.data.token);
         toast.success(isLogin? "Login successful!": "Account created successfully!")
         
         setTimeout(() => {
            navigate(`/dashboard`);
         }, 4000);
      } catch (error) {
         toast.error(error.response?.data?.message || "Server error");
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 text-gray-200 p-4">

         {/* Logo and Header - Replaced with CodeMetricsLogo */}
         <div className="mb-6">
            <CodeMetricsLogo />
         </div>

         {/* Auth Container */}
         <div className="w-full max-w-md bg-black/30 backdrop-blur-lg rounded-lg shadow-lg overflow-hidden border border-gray-700/50">
            {/* Tabs */}
            <div className="flex border-b border-gray-700">
               <button onClick={() => !loading && setIsLogin(true)} disabled={loading} className={`flex-1 py-4 font-medium text-sm transition-colors duration-300 
               ${isLogin ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400'} ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:text-gray-200'}`}>
                  Login
               </button>

               <button onClick={() => !loading && setIsLogin(false)} disabled={loading} className={`flex-1 py-4 font-medium text-sm transition-colors duration-300 
               ${!isLogin ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400'} ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:text-gray-200'}`}>
                  Register
               </button>
            </div>

            {/* Form */}
            <div className="p-6">
               <h2 className="text-xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">
                  {isLogin ? 'Welcome back!' : 'Create an account'}
               </h2>

               <form onSubmit={handleSubmit}>
                  {/* Name Field (Register only) */}
                  {!isLogin && (
                     <>
                        <div className="mb-4 transition-opacity duration-300" style={{ opacity: loading ? 0.6 : 1 }}>
                           <label htmlFor="name" className="block text-sm font-medium mb-1 text-gray-300">
                              Full Name
                           </label>
                           <div className="relative">
                              <User className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                              <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" required
                              disabled={loading} className="w-full bg-gray-700/60 border border-gray-600/80 rounded-lg py-2 px-4 pl-10 text-white 
                              placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150" />
                           </div>
                        </div>
                        <div className="mb-4 transition-opacity duration-300" style={{ opacity: loading ? 0.6 : 1 }}>
                           <label htmlFor="name" className="block text-sm font-medium mb-1 text-gray-300">
                              Codeforces Handle
                           </label>
                           <div className="relative">
                              <User className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                              <input id="handle" type="text" value={handle} onChange={(e) => setHandle(e.target.value)} placeholder="Enter your codeforces handle" required
                              disabled={loading} className="w-full bg-gray-700/60 border border-gray-600/80 rounded-lg py-2 px-4 pl-10 text-white 
                              placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150" />
                           </div>
                        </div>
                     </>
                  )}

                  {/* Email Field */}
                  <div className="mb-4 transition-opacity duration-300" style={{ opacity: loading ? 0.6 : 1 }}>
                     <label htmlFor="email" className="block text-sm font-medium mb-1 text-gray-300">
                        Email Address
                     </label>
                     <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required
                        disabled={loading} className="w-full bg-gray-700/60 border border-gray-600/80 rounded-lg py-2 px-4 pl-10 text-white 
                        placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150" />
                     </div>
                  </div>

                  {/* Password Field */}
                  <div className="mb-6 transition-opacity duration-300" style={{ opacity: loading ? 0.6 : 1 }}>
                     <label htmlFor="password" className="block text-sm font-medium mb-1 text-gray-300">
                        Password
                     </label>
                     <div className="relative">
                        <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                        <input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                        placeholder={isLogin ? "Enter your password" : "Create a strong password"} required disabled={loading}
                        className="w-full bg-gray-700/60 border border-gray-600/80 rounded-lg py-2 px-4 pl-10 pr-10 text-white placeholder-gray-400 
                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150"/>

                        <button type="button" className="absolute right-3 top-2.5" onClick={() => !loading && setShowPassword(!showPassword)} disabled={loading}>
                           {showPassword ? (<EyeOff className="h-5 w-5 text-gray-400" />) : (<Eye className="h-5 w-5 text-gray-400" />)}
                        </button>
                     </div>
                  </div>

                  {/* Login/Register Button */}
                  <button type="submit" disabled={loading} className={`w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium 
                  py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center ${loading ? 'opacity-70 cursor-not-allowed'
                  : 'hover:bg-blue-700 shadow-lg hover:shadow-blue-500/20'}`}>
                     {loading ? (
                        <div className="flex items-center space-x-2">
                           <span className="loading-dots flex space-x-1">
                              <span className="animate-bounce h-2 w-2 bg-white rounded-full inline-block" style={{ animationDelay: "0ms" }}></span>
                              <span className="animate-bounce h-2 w-2 bg-white rounded-full inline-block" style={{ animationDelay: "150ms" }}></span>
                              <span className="animate-bounce h-2 w-2 bg-white rounded-full inline-block" style={{ animationDelay: "300ms" }}></span>
                           </span>
                           <span>{isLogin ? 'Signing In' : 'Creating Account'}</span>
                        </div>
                     ) : (
                        <>
                           {isLogin ? 'Sign In' : 'Create Account'}
                        </>
                     )}
                  </button>
               </form>

               {/* Switch between login/register */}
               <div className="mt-6 text-center">
                  <p className="text-sm text-gray-400">
                     {isLogin ? "Don't have an account?" : "Already have an account?"}
                     <button onClick={() => !loading && toggleAuthMode()} disabled={loading} className={`ml-1 text-blue-400 font-medium 
                     transition duration-150 ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:text-blue-300'}`}>
                        {isLogin ? 'Sign up' : 'Sign in'}
                     </button>
                  </p>
               </div>
            </div>
         </div>
      </div>
   );
}