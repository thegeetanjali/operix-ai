import { Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Dashboard from "./pages/Dashboard"
import Sales from "./pages/Sales"
import Inventory from "./pages/Inventory"
// import Customers from "./pages/Customers"
import Login from "./pages/Auth/Login"
import Signup from "./pages/Auth/Signup"
import PasswordRecovery from "./pages/Auth/PasswordRecovery"
// import AIInsights from "./components/AIInsights"

export default function App() {
  return (
    <Routes>

      {/* Auth Routes (no layout) */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/password-recovery" element={<PasswordRecovery />} />

      {/* Main App Layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/inventory" element={<Inventory />} />
        {/* <Route path="/customers" element={<Customers />} /> */}
        {/* <Route path="/ai-insights" element={<AIInsights />} /> */}
      </Route>

    </Routes>
  )
}
