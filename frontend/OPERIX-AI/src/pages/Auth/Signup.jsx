import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleSignup = (e) => {
    e.preventDefault()
    // Add signup logic here
    navigate("/login")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#c7d7eb] px-2 sm:px-0">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl px-4 sm:px-8 py-8 sm:py-10 relative">

        {/* Top Illustration */}
        <div className="absolute -top-14 right-6">
          <div className="relative">
            <div className="w-10 h-10 bg-green-500 rounded-full absolute -left-6 top-4" />
            <div className="w-10 h-14 bg-yellow-400 rounded-full" />
            <div className="w-0 h-0 border-l-[30px] border-l-transparent border-b-[40px] border-b-teal-700 ml-6 -mt-6" />
          </div>
        </div>

        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="text-blue-600 text-3xl font-bold">▲</div>
        </div>

        <h2 className="text-center text-xl font-semibold mb-6">Sign Up</h2>

        <form onSubmit={handleSignup}>
          {/* Full Name */}
          <div className="mb-4">
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              type="text"
              placeholder="Jiangyu"
              className="w-full mt-1 px-4 py-3 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Username */}
          <div className="mb-4">
            <label className="text-sm text-gray-600">Username</label>
            <input
              type="text"
              placeholder="johnkevine4362"
              className="w-full mt-1 px-4 py-3 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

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

          {/* Social Signup */}
          <div className="flex gap-3 mb-4">
            <button type="button" className="flex-1 border rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-50">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5"
              />
              Google
            </button>

            <button type="button" className="flex-1 border rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-50">
              <img
                src="https://www.svgrepo.com/show/448224/facebook.svg"
                alt="Facebook"
                className="w-5"
              />
              Facebook
            </button>
          </div>

          {/* Terms */}
          <div className="flex items-start gap-2 text-sm mb-5">
            <input type="checkbox" className="mt-1 accent-blue-600" />
            <p className="text-gray-600">
              By creating an account you agree to the{" "}
              <span className="text-blue-600 cursor-pointer hover:underline">
                terms of use
              </span>{" "}
              and our{" "}
              <span className="text-blue-600 cursor-pointer hover:underline">
                privacy policy
              </span>.
            </p>
          </div>

          {/* Submit */}
          <button type="submit" className="w-full bg-indigo-500 text-white py-3 rounded-lg font-medium hover:bg-indigo-600 transition">
            Create account
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 cursor-pointer hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}
