import { NavLink, Link } from "react-router-dom"
import { MdDashboard, MdInventory, MdSettings } from "react-icons/md"
import { FiShoppingBag, FiUsers } from "react-icons/fi"
import { BsStars } from "react-icons/bs"
import logo from "../assets/logo.jpg"

const links = [
  { name: "Dashboard", path: "/", icon: MdDashboard },
  { name: "Sales", path: "/sales", icon: FiShoppingBag },
  { name: "Inventory", path: "/inventory", icon: MdInventory },
  { name: "Customers", path: "/customers", icon: FiUsers },
  { name: "AI Insights", path: "/ai-insights", icon: BsStars },
  { name: "Settings", path: "/settings", icon: MdSettings }
]

export default function Sidebar() {
  return (
    <aside className="w-56 bg-white shadow-md h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 flex items-center gap-2">
        <img src={logo} alt="Operix Logo" className="w-8 h-8" />
        <span className="text-xl font-semibold text-gray-800">OPERIX</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {links.map(link => {
          const Icon = link.icon
          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? "bg-blue-50 text-blue-600" 
                    : "text-gray-500 hover:bg-gray-100"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {link.name}
            </NavLink>
          )
        })}
      </nav>

      {/* User Profile - Fixed at bottom */}
      <div className="p-4 border-t mt-auto sticky bottom-0 bg-white">
        <Link to="/login" className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
          <img
            src="https://i.pravatar.cc/40?img=12"
            alt="User"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="text-sm font-medium text-gray-800">Ewan Andel</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </Link>
      </div>
    </aside>
  )
}
