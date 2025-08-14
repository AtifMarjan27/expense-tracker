import { FaHandSparkles } from "react-icons/fa";

export default function WelcomeBanner({ userdata }) {
  return (
    <div className="flex items-center justify-start bg-gradient-to-r from-blue-500 to-indigo-600 p-3 rounded-xl shadow-md mb-6 space-x-3">
    
      <p className="text-white text-lg font-semibold">
        Welcome Back, <span className="text-2xl font-bold">{userdata?.name || "Guest"}</span>
      </p>
        <FaHandSparkles className="text-yellow-300 text-3xl animate-pulse" />
    </div>
  );
}
