import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Login = () => {
    const navigate = useNavigate();
    const [mode, setMode] = useState("email");
    const [form, setForm] = useState({ emailOrId: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const user = JSON.parse(localStorage.getItem("user"));

        if (token && user) {
            navigate("/home");
        }
    }, []);


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("http://localhost:5108/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    identifier: form.emailOrId,
                    password: form.password,
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Login failed");

            // Save token and user
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            // Redirect by role
            const role = data.user.role;
            if (role === "Admin") navigate("/");
            else if (role === "Security") navigate("/");
            else if (role === "Student") navigate("/");
            else navigate("/unauthorized");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white px-4">
            <div className="w-full max-w-sm bg-gray-900 p-8 rounded-xl shadow-lg">
                <div className="flex justify-center mb-6">
                    <img src="/src/assets/baze-logo.png" alt="Logo" className="w-20" />
                </div>

                {/* Toggle Login Type */}
                <div className="flex justify-center mb-4 space-x-4 text-sm">
                    <button
                        onClick={() => setMode("email")}
                        className={`py-1 px-3 rounded-full ${mode === "email" ? "bg-orange-600" : "bg-gray-700"
                            }`}
                    >
                        Login with Email
                    </button>
                    <button
                        onClick={() => setMode("id")}
                        className={`py-1 px-3 rounded-full ${mode === "id" ? "bg-orange-600" : "bg-gray-700"
                            }`}
                    >
                        Login with ID
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm mb-1">
                            {mode === "email" ? "Email" : "ID"}
                        </label>
                        <input
                            type={mode === "email" ? "email" : "text"}
                            name="emailOrId"
                            value={form.emailOrId}
                            onChange={handleChange}
                            placeholder={mode === "email" ? "example@bazeuniversity.edu.ng" : "Enter ID"}
                            className="w-full px-3 py-2 rounded-md bg-gray-800 text-white border border-gray-700"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            className="w-full px-3 py-2 rounded-md bg-gray-800 text-white border border-gray-700"
                            required
                        />
                    </div>

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-md font-semibold"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <div className="text-sm text-center text-gray-400 mt-6">
                    <p>
                        Not a staff or student?{" "}
                        <span
                            onClick={() => navigate("/visitor-login")}
                            className="text-orange-400 hover:underline cursor-pointer"
                        >
                            Continue as Visitor
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
