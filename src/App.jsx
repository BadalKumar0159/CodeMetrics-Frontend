import { Routes, Route, BrowserRouter } from "react-router-dom";
import Leaderboard from "./pages/Leaderboard";
import UserDetailsPage from "./pages/UserProfile";
import AuthPages from "./pages/AuthPage";
import UsernameManagementPage from "./pages/UsernameManagement";
import CPDashboard from "./pages/Dashboard";
import CPResources from "./pages/CPResources";
import CP31_ladder from "./pages/CP31";
import { Toaster } from 'sonner';

const app = () => {
  return (

    <BrowserRouter>
      <Toaster
        position="top-right"
        theme="dark"
        richColors={false}
        closeButton
        duration={3000}
        toastOptions={{
        classNames: {
            toast: "!rounded-xl !shadow-xl !backdrop-blur-md",

            info: "!bg-[#102f46] !border !border-[#4b9acb] !text-[#d6e8f5]",

            warning: "!bg-[#3d3508] !border !border-[#c5a82c] !text-[#fff2a8]",

            error: "!bg-[#3b2023] !border !border-[#d45b5b] !text-[#ffdada]",

            success: "!bg-[#073b32] !border !border-[#0f9f83] !text-[#c6f7e9]",

            title: "!font-medium",
            description: "!opacity-80",
          }
        }}
      />

      <Routes>
        <Route path='/' element={<AuthPages></AuthPages>} />
        <Route path='/dashboard' element={<CPDashboard />} />
        <Route path='/username-management' element={<UsernameManagementPage />}></Route>
        <Route path='/leaderboard' element={<Leaderboard />} />
        <Route path='/user-detail/:username' element={<UserDetailsPage />} />
        <Route path='/cp-resources' element={<CPResources />} />
        <Route path='/CP31_ladder' element={<CP31_ladder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default app;