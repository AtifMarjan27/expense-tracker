import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  MdDashboard,
  MdAttachMoney,
  MdMoneyOff,
  MdLogout,
} from "react-icons/md";
import { useEffect, useContext } from "react";
import { userContext } from "../context/UserProfile";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, setIsOpen]);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 h-full bg-white text-gray-800 shadow-md mt-16">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        >
          <aside
            className="fixed left-0 top-0 h-full w-64 bg-white text-gray-800 shadow-lg z-50 animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
};

const SidebarContent = () => {
  const navigate = useNavigate();
  const { setuserdata } = useContext(userContext);

  const activeClasses =
    "bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold border-l-4 border-blue-500";
  const baseClasses =
    "flex items-center gap-3 px-5 py-3 text-[15px] font-medium hover:bg-gray-50 transition-all duration-200";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userdata");
    setuserdata(null);
    navigate("/login", { replace: true });
  };

  return (
    <nav className="flex flex-col gap-1 p-4 text-gray-700 text-[15px] font-medium">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `${baseClasses} ${isActive ? activeClasses : ""}`
        }
      >
        <MdDashboard className="text-xl" />
        <span>Dashboard</span>
      </NavLink>

      <NavLink
        to="/income"
        className={({ isActive }) =>
          `${baseClasses} ${isActive ? activeClasses : ""}`
        }
      >
        <MdAttachMoney className="text-xl" />
        <span>Income</span>
      </NavLink>

      <NavLink
        to="/expenses"
        className={({ isActive }) =>
          `${baseClasses} ${isActive ? activeClasses : ""}`
        }
      >
        <MdMoneyOff className="text-xl" />
        <span>Expenses</span>
      </NavLink>

      <button
        onClick={handleLogout}
        className={`${baseClasses} text-red-500 hover:bg-red-50 mt-auto`}
      >
        <MdLogout className="text-xl" />
        <span>Logout</span>
      </button>
    </nav>
  );
};

export default Sidebar;
