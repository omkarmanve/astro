import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaPhoneAlt, FaStar } from "react-icons/fa";
import { useEffect, useState } from "react";
import API from "../services/api";

function Home() {

const [astrologers,setAstrologers]=useState([]);

const services=[

{
icon:"☯",
title:"Kundli Matching",
desc:"Detailed horoscope compatibility reading"
},

{
icon:"🪐",
title:"Varshphal",
desc:"Annual planetary predictions"
}

];

useEffect(()=>{

fetchAstrologers();

},[]);

const fetchAstrologers=async()=>{

try{

const response=
await API.get(
"/users/astrologers"
);

setAstrologers(
response.data
);

}
catch(error){

console.log(
"Error:",
error
);

}

};

return(

<div className="astro-body">

<Navbar/>

<section className="hero">

<div className="sky"></div>

<div className="nebula"></div>

<div className="hero-content">

<div className="badge-pill">

✦ India's Trusted Astrology Platform ✦

</div>

<h1 className="hero-title">

Seek the Wisdom <br/>

<span className="gold-gradient">

Stars

</span>

</h1>

<p className="hero-sub">

Connect with India's most revered astrologers and uncover your destiny.

</p>

<div className="hero-buttons">

<button className="btn-primary">

<FaPhoneAlt/>

Book Consultation

</button>

<button className="btn-ghost">

Explore Horoscope

</button>

</div>

</div>

</section>


<section className="section">

<h2 className="section-title">

Expert Astrologers

</h2>

<div className="astro-grid">

{astrologers.length===0 ? (

<h3>
No Astrologers Found
</h3>

):(

astrologers.map((a)=>(

<div
key={a._id}
className="astro-card"
>

<img

src={
a.image ||
"https://via.placeholder.com/300"
}

alt={a.name}

/>

<div className="astro-info">

<h3>

{a.name}

</h3>

<p>

{a.expertise}

</p>

<div className="astro-meta">

<span>

{a.experience}

</span>

<span
className="astro-rating"
>

<FaStar/>

4.9

</span>

</div>

<p>

Age : {a.age}

</p>

</div>

</div>

))

)}

</div>

</section>

<Footer/>

</div>

)

}

export default Home;