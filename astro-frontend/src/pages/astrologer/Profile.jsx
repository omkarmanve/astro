import { useState } from "react";
import axios from "axios";

function Profile() {
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    experience: "",
  });

  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("name", formData.name);
    data.append("bio", formData.bio);
    data.append("experience", formData.experience);

    if (image) {
      data.append("profileImage", image);
    }

    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.put(
        "http://localhost:5000/api/astrologer/profile",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Profile Updated");

      console.log(res.data);
    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">

      {/* Preview Card */}

      <div className="bg-zinc-900 text-white p-6 rounded-xl mb-6 border border-zinc-800">

        {image && (
          <img
            src={URL.createObjectURL(image)}
            alt=""
            className="w-28 h-28 rounded-full object-cover mb-4"
          />
        )}

        {formData.name && (
          <h2 className="text-2xl font-bold">
            {formData.name}
          </h2>
        )}

        {formData.bio && (
          <p className="text-zinc-400 mt-2">
            {formData.bio}
          </p>
        )}

        {formData.experience && (
          <p className="text-yellow-400 mt-2">
            {formData.experience} Years Experience
          </p>
        )}

      </div>

      {/* Form */}

      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 space-y-4"
      >
        <h2 className="text-2xl font-bold text-white">
          Update Profile
        </h2>

        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none"
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
        />

        <textarea
          placeholder="Bio"
          value={formData.bio}
          rows="4"
          className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none"
          onChange={(e) =>
            setFormData({
              ...formData,
              bio: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Experience (Years)"
          value={formData.experience}
          className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none"
          onChange={(e) =>
            setFormData({
              ...formData,
              experience: e.target.value,
            })
          }
        />

        <input
          type="file"
          className="w-full text-white"
          onChange={(e) =>
            setImage(e.target.files[0])
          }
        />

        <button
          type="submit"
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 rounded-lg"
        >
          Update Profile
        </button>
      </form>

    </div>
  );
}

export default Profile;