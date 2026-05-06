import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ProfilePage() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState("");

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await axios.put("http://localhost:3001/update-profile", {
        id: user.id,
        username,
        email,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Profile berhasil diupdate");
    } catch (err) {
      console.error(err);
      alert("Gagal update profile");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-8 rounded-xl shadow w-80"
      >
        <h2 className="text-xl font-bold mb-4">Update Profile</h2>

        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 border rounded mb-3"
          placeholder="Username"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded mb-3"
          placeholder="Email"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded mb-3"
          placeholder="Password baru"
        />

        {/* BACK BUTTON */}
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="w-full bg-gray-500 text-white py-2 rounded mb-3 hover:bg-gray-600"
        >
          Back to Dashboard
        </button>

        {/* UPDATE BUTTON */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Update
        </button>
      </form>
    </div>
  );
}