import React, { useState } from "react";

export default function AuthSection() {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(
            `${isLogin ? "Sign In" : "Sign Up"} successful for ${formData.email}!`
        );
    };

    return (
        <div className="flex items-center justify-center bg-white p-4 min-h-[400px]">

            {/* Card (Smaller) */}
            <div className="bg-gray-100 p-5 rounded-2xl shadow-lg w-full max-w-sm text-black border">

                <h2 className="text-xl font-bold text-center mb-4">
                    {isLogin ? "Welcome Back 👋" : "Create Account 🚀"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-3">

                    {!isLogin && (
                        <input
                            type="text"
                            required
                            placeholder="Full Name"
                            className="w-full p-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-300"
                            onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                            }
                        />
                    )}

                    <input
                        type="email"
                        required
                        placeholder="Email"
                        className="w-full p-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-300"
                        onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                        }
                    />

                    {/* Password */}
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            required
                            placeholder="Password"
                            className="w-full p-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-300"
                            onChange={(e) =>
                                setFormData({ ...formData, password: e.target.value })
                            }
                        />

                        <span
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-2 cursor-pointer text-sm"
                        >
                            {showPassword ? "🙈" : "👁️"}
                        </span>
                    </div>

                    {/* Button */}
                    <button className="w-full bg-black text-white hover:bg-gray-800 transition p-2 rounded-lg font-semibold">
                        {isLogin ? "Sign In" : "Sign Up"}
                    </button>
                </form>

                {/* Toggle */}
                <p
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-center mt-4 text-sm cursor-pointer text-gray-600 hover:underline"
                >
                    {isLogin
                        ? "Don't have an account? Sign Up"
                        : "Already have an account? Sign In"}
                </p>
            </div>
        </div>
    );
}