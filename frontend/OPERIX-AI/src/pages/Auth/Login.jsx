import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    navigate("/")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#c7d7eb]">
      <form onSubmit={handleLogin} className="bg-white w-full max-w-md rounded-2xl shadow-xl px-8 py-10 relative">
        
        {/* Decorative Shapes */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-2">
          <div className="w-6 h-6 bg-yellow-400 rounded-sm rotate-12" />
          <div className="w-6 h-6 bg-green-400 rounded-sm" />
          <div className="w-6 h-6 bg-gray-300 rounded-full" />
          <div className="w-6 h-6 bg-teal-600 rounded-lg" />
          <div className="w-6 h-6 bg-pink-400 rounded-sm" />
        </div>

        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="text-blue-600 text-3xl font-bold">▲</div>
        </div>

        <h2 className="text-center text-xl font-semibold mb-6">Log in</h2>

        {/* Email */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Email Address</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            className="w-full mt-1 px-4 py-3 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Password</label>
          <div className="relative mt-1">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center my-4">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="mx-2 text-sm text-gray-500">Or</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* Social Login */}
        <div className="flex gap-3 mb-4">
          <button className="flex-1 border rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-50">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5"
            />
            Google
          </button>

          <button className="flex-1 border rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-50">
            <img
              src="https://www.svgrepo.com/show/448224/facebook.svg"
              alt="Facebook"
              className="w-5"
            />
            Facebook
          </button>
        </div>

        {/* Remember / Reset */}
        <div className="flex items-center justify-between text-sm mb-6">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-blue-600" />
            Remember me
          </label>
          <a href="#" className="text-blue-600 hover:underline">
            Reset Password?
          </a>
        </div>

        {/* Login Button */}
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition">
          Log in
        </button>

        {/* Signup */}
        <p className="text-center text-sm mt-4">
          Don't have account yet?{" "}
          <Link to="/signup" className="text-blue-600 cursor-pointer hover:underline">
            New Account
          </Link>
        </p>
      </form>
    </div>
  )
}
