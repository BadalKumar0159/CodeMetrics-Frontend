import { useState } from "react";
import { BookOpen, Calendar } from "lucide-react";
import UpcomingContest from "../components/UpcomingContest";
import Footer from "../components/Footer";
import Header from "../components/Header";
import CP31 from "../components/CP31Filter";

const CP_Resources = () => {

   const [activeTab, setActiveTab] = useState(0);

   const TabButton = ({ icon: Icon, label, isActive, onClick }) => (
      <button onClick={onClick} className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2
      ${isActive ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-700/20 scale-105" : 
      "bg-black/40 text-gray-300 hover:bg-black/50 hover:text-white border border-gray-700/50"}`}>
         <Icon className={`h-5 w-5 ${isActive ? "animate-pulse" : ""}`} />
         {label}
      </button>
   );

   return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950  to-blue-950 text-white p-4 md:p-6 flex flex-col">
         <div className="max-w-5xl mx-auto flex-grow w-full">

            {/* Header section */}
            <Header />
            
            {/* Tab Navigation */}
            <div className="flex flex-wrap justify-center gap-4 mb-6">
               <TabButton onClick={() => setActiveTab(0)} icon={BookOpen} label="CP31 Sheet" isActive={activeTab === 0}/>
               <TabButton onClick={() => setActiveTab(1)} icon={Calendar} label="Upcoming Contests" isActive={activeTab === 1}/>
            </div>

            {/* Content Area */}
            <div className="bg-slate-950/50 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden transition-all duration-300 border border-gray-700/60">
               <div className={`relative ${activeTab === 0 ? "h-auto" : "h-[700px]"}`}>

                  {/* Content with conditional height and scrollbar */}
                  <div className={`${activeTab === 0 ? "h-auto" : "h-full overflow-y-auto custom-scrollbar"}`}>
                     {activeTab === 0 ? <CP31 /> : <UpcomingContest />}
                  </div>

               </div>
            </div>

            {/* Footer */}
            <Footer />
            
         </div>
      </div>
   );
};

export default CP_Resources;