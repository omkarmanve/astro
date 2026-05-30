import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

function Astrologers() {

  const [astrologers, setAstrologers] =
    useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    fetchAstrologers();

  }, []);

  const fetchAstrologers = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/astrologer"
      );

      setAstrologers(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  const startChat = async (
    astrologerId
  ) => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/astrologer/start-chat",
        {
          userId: "USER_ID",

          astrologerId,
        }
      );

      navigate(
        `/chat/${res.data._id}`
      );

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div>

      <h1>All Astrologers</h1>

      {astrologers.map((astro) => (

        <div key={astro._id}>

          <img
            src={`http://localhost:5000/uploads/${astro.profilePhoto}`}
            alt=""
            width="120"
          />

          <h2>{astro.name}</h2>

          <p>{astro.bio}</p>

          <p>
            Experience:
            {astro.experience}
            Years
          </p>

          <button
            onClick={() =>
              startChat(astro._id)
            }
          >
            Chat Now
          </button>

        </div>
      ))}

    </div>
  );
}

export default Astrologers;