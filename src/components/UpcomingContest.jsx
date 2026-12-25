import { useEffect, useState, useCallback, useMemo } from "react";
import { Clock, Calendar, ExternalLink, ArrowRight, Trophy } from "lucide-react";
import axios from "axios";

const link = import.meta.env.VITE_BACKEND_LINK;

const UpcomingContest = () => {
   const [contests, setContests] = useState([]);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState();
   const [visibleCount, setVisibleCount] = useState(6);

   const loadMore = () => {
      setVisibleCount((prev) => Math.min(prev + 6, contests.length));
   };

   const formatDate = useCallback((timestamp) => {
      const date = new Date(timestamp * 1000);
      console.log(date);
      return date.toLocaleDateString(undefined, {
         weekday: "short",
         month: "short",
         day: "numeric",
      });
   }, []);

   const formatTime = useCallback((timestamp) => {
      const date = new Date(timestamp * 1000);
      return date.toLocaleTimeString(undefined, {
         hour: "2-digit",
         minute: "2-digit",
      });
   }, []);

   const timeLeft = useCallback((startTimeSeconds) => {
      const now = Math.floor(Date.now() / 1000);
      const timeLeft = startTimeSeconds - now;

      if (timeLeft <= 0) return "Starting soon";

      const days = Math.floor(timeLeft / 86400);
      const hours = Math.floor((timeLeft % 86400) / 3600);
      const minutes = Math.floor((timeLeft % 3600) / 60);

      if (days > 0) return `${days}d ${hours}h`;
      return `${hours}h ${minutes}m`;
   }, []);

   const visibleContests = useMemo(() => {
      return contests.slice(0, visibleCount);
   }, [contests, visibleCount]);

   const fetchContests = useCallback(async () => {
      setLoading(true);

      try {
         const response = await axios.get(`${link}/api/codeforces/contests`);

         setContests(response.data.contestData || []);
      } catch (err) {
         setError("Failed to fetch contests. Please try again later.");
      } finally {
         setLoading(false);
      }
   }, []);

   useEffect(() => {
      fetchContests();
   }, [fetchContests]);

   return (
      <div className=" relative p-6">
         <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-500"></div>
         <h2 className="flex items-center justify-center gap-2 text-2xl font-bold text-blue-100 mb-10">
            <Trophy className="text-blue-400 size-6" />
            Upcoming Codeforces Contests
         </h2>

         {loading && (
            <div className="flex justify-center items-center py-16">
               <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-2 border-blue-500 opacity-20"></div>
                  <div className="absolute inset-0 rounded-full border-t-2 border-blue-400 animate-spin"></div>
               </div>
            </div>
         )}

         {error && (
            <div className="bg-red-900/20 backdrop-blur-md border border-red-800/40 text-red-400 p-4 rounded-xl text-center my-4">
               {error}
            </div>
         )}

         {!loading && !error && contests.length === 0 && (
            <div className="bg-blue-900/20 backdrop-blur-md border border-blue-800/40 text-blue-300 p-6 rounded-xl text-center">
               No upcoming contests found at the moment
            </div>
         )}

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 will-change-transform">
            {visibleContests.map((contest, index) => (
               <div key={contest.id || index} className="bg-slate-950 backdrop-blur-md rounded-xl overflow-hidden border border-gray-700/50
               hover:border-blue-700/40 transition-all duration-300 transform hover:-translate-y-1 
               will-change-transform">
                  <div className="p-4 bg-blue-900/50  border-b border-gray-700/40">
                     <div className="flex justify-between items-start">
                        <h3 className="text-lg font-semibold text-blue-300 line-clamp-1 flex-1 pr-2" title={contest.name}>
                           {contest.name}
                        </h3>
                        <span className="text-xs font-medium bg-blue-600/30 text-blue-200 px-2 py-1 rounded-full whitespace-nowrap">
                           {timeLeft(contest.startTimeSeconds)}
                        </span>
                     </div>
                  </div>

                  <div className="p-4">
                     <div className="space-y-3 mb-5">
                        <div className="flex items-center text-gray-300">
                           <Calendar className="w-4 h-4 mr-2 text-blue-400" />
                           <span className="text-sm">
                              {formatDate(contest.startTimeSeconds)}
                           </span>
                        </div>
                   
                        <div className="flex items-center text-gray-300">
                           <Clock className="w-4 h-4 mr-2 text-blue-400" />
                           <span className="text-sm">
                              {formatTime(contest.startTimeSeconds)}
                           </span>
                        </div>

                        <div className="text-gray-300 text-sm flex items-center">
                           <span className="inline-block w-2 h-2 rounded-full bg-indigo-400 mr-2"></span>
                           <span>
                              {Math.floor(contest.durationSeconds / 3600)} hrs{" "}
                              {Math.floor((contest.durationSeconds % 3600) / 60)} mins
                           </span>
                        </div>
                     </div>

                     <div className="flex justify-end">
                        <button onClick={() => window.open("https://codeforces.com/contests", "_blank")} className="flex items-center justify-center 
                        gap-1 px-3 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 
                        transition-all text-sm font-medium">
                           Register
                           <ExternalLink size={14} className="opacity-80" />
                        </button>
                     </div>
                  </div>
               </div>
            ))}
         </div>

         {!loading && visibleCount < contests.length && (
            <div className="flex justify-center mt-8">
               <button onClick={loadMore} className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600/80 to-indigo-600/80 
               text-white rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all shadow-md shadow-blue-900/20 backdrop-blur-md">
                  <span>Load More</span>
                  <ArrowRight size={16} />
               </button>
            </div>
         )}
      </div>
   );
};

export default UpcomingContest;
