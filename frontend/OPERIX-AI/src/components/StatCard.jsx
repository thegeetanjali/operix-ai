import { FiTrendingUp, FiUsers, FiShoppingBag, FiAlertOctagon } from "react-icons/fi"

const iconMap = {
  revenue: { icon: FiTrendingUp, bg: "bg-blue-100", color: "text-blue-500" },
  customers: { icon: FiUsers, bg: "bg-pink-100", color: "text-pink-500" },
  orders: { icon: FiShoppingBag, bg: "bg-yellow-100", color: "text-yellow-500" },
  alerts: { icon: FiAlertOctagon, bg: "bg-blue-100", color: "text-blue-500" }
}

export default function StatCard({ title, value, icon = "revenue" }) {
  const iconConfig = iconMap[icon] || iconMap.revenue
  const IconComponent = iconConfig.icon

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow flex items-center gap-4 min-w-0 max-w-sm w-full mx-auto">
      <div className={`w-12 h-12 ${iconConfig.bg} rounded-full flex items-center justify-center flex-shrink-0`}>
        <IconComponent className={`w-6 h-6 ${iconConfig.color}`} />
      </div>
      <div className="min-w-0 text-center w-full">
        <h2 className="text-xl font-semibold text-gray-800 truncate">{value}</h2>
        <p className="text-gray-400 text-sm truncate">{title}</p>
      </div>
    </div>
  )
}
