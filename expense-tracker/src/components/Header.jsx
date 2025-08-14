import { Menu } from "lucide-react";
import { useContext } from "react";
import { userContext } from "../context/UserProfile"; // ✅ Import context

const Header = ({ toggleSidebar }) => {
  const { userdata } = useContext(userContext); // ✅ Access user data

  return (
    <header className="fixed left-0 right-0 top-0 z-10  bg-white  shadow-sm px-4 py-3 flex items-center justify-between ">
      {/* Left: Menu + Title */}
      <div className="flex items-center gap-3">
        <button
          className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition"
          onClick={toggleSidebar}
        >
          <Menu className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="hidden sm:block text-lg font-semibold text-gray-800 tracking-tight">
          Expense Tracker
        </h1>
      </div>

      {/* Right: Profile */}
      <div className="flex items-center gap-3">
        {/* Profile Image */}
        <div className="h-10 w-10 rounded-full overflow-hidden border border-gray-300 shadow-sm">
          <img
            src={userdata?.profilePicture || "/default-avatar.png"} // ✅ Use user's profile picture
            alt="Profile"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Name + Email */}
        <div className="hidden sm:flex flex-col leading-tight">
          <span className="text-sm font-medium text-[#3B82F6]">
            {userdata?.name || "Guest"} {/* ✅ Show user name */}
          </span>
          <span className="text-xs text-gray-500">
            {userdata?.email || ""} {/* ✅ Show email */}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
