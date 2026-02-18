import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.jpg";
import recoveryimg from "../../assets/recoverimg.png";


export default function PasswordRecovery() {
	const [email, setEmail] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const navigate = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault();
		setSubmitted(true);
		// Here you would typically trigger a password reset email
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-[#b9cbe3]">
			<div className="bg-white rounded-2xl shadow-xl w-full max-w-md px-8 py-10 relative flex flex-col items-center">
				{/* Logo */}
				<img
					src={logo} alt="Logo"
					className="w-12 h-12 object-contain mx-auto mb-4"
				/>
				<h2 className="text-center text-xl font-semibold mb-6 text-gray-800">Recover</h2>
				{submitted ? (
					<div className="text-center text-green-600 mb-6">
						If this email is registered, you will receive a password reset link.
					</div>
				) : (
					<form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
						<label className="text-sm text-gray-600 w-full mb-1" htmlFor="email">Email Address</label>
						<input
							id="email"
							type="email"
							value={email}
							onChange={e => setEmail(e.target.value)}
							placeholder="example@gmail.com"
							required
							className="w-full mb-6 px-4 py-3 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<button
							type="submit"
							className="w-full bg-[#4f6af1] text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition mb-2"
						>
							Reset Your Password
						</button>
					</form>
				)}
				{/* Bottom Illustration */}
				<img
					src={recoveryimg}
					alt="Recover Illustration"
					className="w-28 absolute -bottom-8 left-1/2 -translate-x-1/2 select-none pointer-events-none"
					draggable="false"
				/>
			</div>
		</div>
	);
}
