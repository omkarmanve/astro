import { Link, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  Home,
  User,
  MessageCircle,
  Wallet,
  Star,
} from "lucide-react";

function AstrologerDashboard() {
  const [astrologer, setAstrologer] =
    useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res =
        await axios.get(
          "http://localhost:5000/api/astrologer/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      setAstrologer(
        res.data.astrologer
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-950 text-white">

      {/* Sidebar */}

      <div className="w-72 bg-zinc-900 border-r border-zinc-800 p-5">

        <h1 className="text-2xl font-bold text-yellow-400 mb-10">
          Astrologer Panel
        </h1>

        <nav className="space-y-3">

          <Link
            to="/astrologer"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-800"
          >
            <Home size={20} />
            Dashboard
          </Link>

          <Link
            to="/astrologer/profile"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-800"
          >
            <User size={20} />
            Profile
          </Link>

          <Link
            to="/astrologer/chats"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-800"
          >
            <MessageCircle size={20} />
            Chats
          </Link>

          <Link
            to="/astrologer/earnings"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-800"
          >
            <Wallet size={20} />
            Earnings
          </Link>

          <Link
            to="/astrologer/reviews"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-800"
          >
            <Star size={20} />
            Reviews
          </Link>

        </nav>
      </div>

      {/* Main Content */}

      <div className="flex-1 p-6">

        {/* Profile Card */}

        {astrologer && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-6">

            {astrologer.profileImage && (
              <img
                src={`http://localhost:5000/${astrologer.profileImage}`}
                alt=""
                className="w-24 h-24 rounded-full object-cover mb-4"
              />
            )}

            {astrologer.name && (
              <h2 className="text-2xl font-bold">
                {astrologer.name}
              </h2>
            )}

            {astrologer.bio && (
              <p className="text-zinc-400 mt-2">
                {astrologer.bio}
              </p>
            )}

            {astrologer.experience && (
              <p className="text-yellow-400 mt-2">
                {astrologer.experience} Years Experience
              </p>
            )}

          </div>
        )}

        <Outlet />

      </div>

    </div>
  );
}

export default AstrologerDashboard;