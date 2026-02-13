import StatCard from "../components/StatCard";
import SalesChart from "../components/SalesChart";
import SalesTable from "../components/SalesTable";
import AIInsights from "../components/AIInsights";

// Dummy Top Products component
function TopProducts() {
  return (
    <div className="bg-white rounded-xl shadow p-5 mt-6">
      <h2 className="text-lg font-semibold mb-4">Top Products</h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="https://cdn-icons-png.flaticon.com/512/104/104882.png" alt="Wireless Earbuds" className="w-10 h-10" />
            <span className="font-medium text-gray-700">Wireless Earbuds</span>
          </div>
          <div className="text-right">
            <span className="text-gray-500 text-sm">$89</span><br />
            <span className="text-xs text-gray-400">12,480</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="https://cdn-icons-png.flaticon.com/512/104/104882.png" alt="Adidas Sneakers" className="w-10 h-10" />
            <span className="font-medium text-gray-700">Adidas Sneakers</span>
          </div>
          <div className="text-right">
            <span className="text-gray-500 text-sm">$120</span><br />
            <span className="text-xs text-gray-400">3,600</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div>
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6 mt-6">
        <StatCard title="Total Revenue" value="$24.6k" icon="revenue" />
        <StatCard title="Total Customers" value="1200+" icon="customers" />
        <StatCard title="Orders" value="200+" icon="orders" />
        <StatCard title="Low Stock Alerts" value="150+" icon="alerts" />
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Sales Overview and Recent Sales */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-white p-5 rounded-xl shadow">
            <SalesChart />
          </div>
          <div className="bg-white p-5 rounded-xl shadow">
            <SalesTable />
          </div>
        </div>
        {/* Right: AI Insights and Top Products */}
        <div className="flex flex-col gap-6">
          <div className="bg-white p-5 rounded-xl shadow">
            <AIInsights />
          </div>
          <TopProducts />
        </div>
      </div>
    </div>
  );
}
