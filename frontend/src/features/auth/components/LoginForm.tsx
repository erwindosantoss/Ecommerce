import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginService } from "../services/authService";

export default function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await loginService(email, password);
      console.log("DATA LOGIN:", data); // 🔥 tambahkan ini
      localStorage.setItem("token", data.token);
      // simpan token
      localStorage.setItem("user", JSON.stringify(data.user));
      // redirect ke dashboard
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-2xl shadow-xl w-80"
    >
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        Welcome Back 👋
      </h2>

      {error && (
        <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-sm">
          {error}
        </div>
      )}

      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        type="submit"
        disabled={loading}
        className={`w-full py-3 rounded-lg text-white transition ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-500 hover:bg-blue-600"
        }`}
      >
        {loading ? "Loading..." : "Login"}
      </button>

      <p className="text-center text-sm text-gray-500 mt-4">
        Don't have an account?{" "}
        <span
          onClick={() => navigate("/register")}
          className="text-blue-500 hover:underline cursor-pointer"
        >
          Register
        </span>
      </p>
    </form>
  );
}
