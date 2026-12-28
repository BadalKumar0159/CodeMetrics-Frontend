import { useState, useEffect } from 'react';
import { User, Trash2, Loader, Award, ExternalLink } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import Header from '../components/Header'
import Footer from '../components/Footer';
import UsernameAdder from '../components/UsernameAdder';
const link = import.meta.env.VITE_BACKEND_LINK;

const UsernameManagementPage = () => {

   const [usernames, setUsernames] = useState([]);
   const [loading, setLoading] = useState(true);
   const [deleteLoading, setDeleteLoading] = useState({});

   const token = localStorage.getItem('token');

   const handleAddUser = (newUser) => {
      setUsernames(prev => [...prev, newUser.user]);
   };

   const handleRemoveUser = async (username) => {
      setDeleteLoading(prev => ({ ...prev, [username]: true }));
      try{
         await axios.post(`${link}/api/user/remove`, { username }, { headers: {Authorization: token} })

         setUsernames(prev => prev.filter(name => name !== username));
         toast.success(`${username} removed successfully!`);
      } catch (error) {
         toast.error(error.response?.data?.message || "Failed to remove username");
      } finally {
         setDeleteLoading(prev => ({ ...prev, [username]: false }));
      }
   };

   const loadUsernames = async () => {
      try{
         const response = await axios.get(`${link}/api/user/fetchusernames`,  { headers: { Authorization: token } });
         setUsernames(response.data.data || []);

      } catch (error){
           toast.error(error.response?.data?.message || "Failed to fetch usernames");
      } finally {
         setLoading(false);
      }
   };

   useEffect(() => {
      loadUsernames();
   }, []);

   return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 to-blue-950 text-white p-3 sm:p-6">
         <div className="max-w-4xl mx-auto">
            {/* Header section with logo */}
            <Header />

            {/* Main Content Section */}
            <div className="flex flex-col md:grid md:grid-cols-3 gap-4 sm:gap-6">

               {/* Left column - Username adder - Full width on mobile, 1/3 on desktop */}
               <div className="w-full md:col-span-1">
                 <UsernameAdder onAddUser={handleAddUser} />
               </div>

               {/* Right column - Usernames list - Full width on mobile, 2/3 on desktop */}
               <div className="w-full md:col-span-2">

                  {/* Usernames list */}
                  <div className="bg-slate-950/50 backdrop-blur-lg rounded-xl shadow-xl border border-gray-700/40 overflow-hidden">
                     <h2 className="flex items-center gap-1 sm:gap-2 p-3 sm:p-4 border-b border-gray-700/70 text-base sm:text-lg font-bold 
                     text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">
                        <Award size={16} className="text-blue-300 sm:w-5 sm:h-5" />
                        Competitors ({loading ? '...' : usernames.length})
                     </h2>

                     {loading ? (
                        <div className="flex justify-center items-center p-8 sm:p-12">
                           <div>
                              <Loader className="w-8 h-8 sm:w-10 sm:h-10 animate-spin text-blue-400 mx-auto mb-3" />
                              <p className="text-gray-400 text-sm">Loading competitors...</p>
                           </div>
                        </div>
                     ) : usernames.length === 0 ? (
                        <div className="p-8 sm:p-12 text-center">
                           <User className="w-10 h-10 sm:w-12 sm:h-12 text-gray-600 mx-auto mb-3" />
                           <p className="text-gray-400 mb-2 text-sm">No competitors added yet.</p>
                           <p className="text-gray-500 text-xs sm:text-sm">Add your first competitor using the form on the left.</p>
                        </div>
                     ) : (
                        <ul className="divide-y divide-gray-700/70 max-h-80 sm:max-h-96 overflow-y-auto">
                           {usernames.map((username, index) => (
                              <li key={username} className={`flex items-center justify-between p-3 sm:p-4 hover:bg-blue-600/10 transition-colors`}>
                                 <div className="flex items-center gap-2 sm:gap-3">
                                    <div className="bg-blue-600/20 p-1.5 sm:p-2 rounded-full">
                                       <User className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                                    </div>
                                    <div>
                                       <a href={`https://codeforces.com/profile/${username}`} target="_blank" rel="noopener noreferrer"
                                          className="text-blue-300 hover:text-blue-200 font-medium flex items-center gap-1 hover:underline text-sm" >
                                          {username}
                                          <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-70" />
                                       </a>
                                    </div>
                                 </div>

                                 <button onClick={() => handleRemoveUser(username)} disabled={deleteLoading[username]}
                                    className="text-red-400 hover:text-red-300 p-1.5 sm:p-2 rounded-full hover:bg-red-900/30 transition-all">
                                    {deleteLoading[username] ? (
                                       <Loader className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                                    ) : (
                                       <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                                    )}
                                 </button>
                              </li>
                           ))}
                        </ul>
                     )}
                  </div>
               </div>
            </div>

            <Footer />
         </div>

      </div>
   );
};

export default UsernameManagementPage;