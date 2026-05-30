import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaStar } from "react-icons/fa";
import { useEffect, useState } from "react";
import API from "../services/api";

function Home() {
  const [astrologers, setAstrologers] = useState([]);

  useEffect(() => {
    fetchAstrologers();
  }, []);

  const fetchAstrologers = async () => {
    try {
      const response = await API.get("/astrologer/all");
      setAstrologers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-4xl font-bold text-center mb-10">
          🔮 Expert Astrologers
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {astrologers.map((a) => (
            <div
              key={a._id}
              className="bg-gray-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-purple-500/30 hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={
                  a.profileImage
                    ? `http://localhost:5000/${a.profileImage}`
                    : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                }
                alt={a.name}
                className="w-full h-72 object-cover"
              />

              <div className="p-5">
                <h3 className="text-2xl font-semibold mb-2">
                  {a.name}
                </h3>

                <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                  {a.bio || "Professional Astrologer"}
                </p>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-purple-400 font-medium">
                    {a.experience || 0}+ Years Exp.
                  </span>

                  <span className="flex items-center gap-1 text-yellow-400">
                    <FaStar />
                    4.9
                  </span>
                </div>

                <button className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition">
                  Chat Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {astrologers.length === 0 && (
          <div className="text-center text-gray-400 mt-10">
            No Astrologers Available
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

export default Home;