import { FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {

return(

<nav
style={{

display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"18px 50px",
background:"rgba(8,7,26,0.95)",
borderBottom:
"1px solid rgba(232,184,122,0.15)",
position:"sticky",
top:0,
zIndex:1000

}}
>

{/* Logo */}

<h2
style={{

color:"#E8B87A",
fontFamily:"Cinzel, serif",
letterSpacing:"2px"

}}
>

✦ ASTROVEDA

</h2>


{/* Menu */}

<div
style={{

display:"flex",
gap:"25px",
alignItems:"center"

}}
>

<Link
to="/"
style={linkStyle}
>

Home

</Link>

<Link
to="/horoscope"
style={linkStyle}
>

Horoscope

</Link>

<Link
to="/astrologers"
style={linkStyle}
>

Astrologers

</Link>

<Link
to="/services"
style={linkStyle}
>

Services

</Link>

<Link
to="/contact"
style={linkStyle}
>

Contact

</Link>

</div>


{/* Right Buttons */}

<div
style={{

display:"flex",
gap:"15px",
alignItems:"center"

}}
>

<Link
to="/login"
>

<button
style={loginBtn}
>

Login

</button>

</Link>


<Link
to="/signup"
>

<button
style={signupBtn}
>

Signup

</button>

</Link>


<button
style={consultBtn}
>

<FaPhoneAlt
style={{
marginRight:"8px"
}}
/>

Consult

</button>

</div>

</nav>

)

}

const linkStyle={

textDecoration:"none",
color:"#F0E8D5",
fontSize:"14px"

}

const loginBtn={

padding:"10px 18px",
background:"transparent",
border:
"1px solid rgba(255,255,255,.2)",
borderRadius:"30px",
color:"white",
cursor:"pointer"

}

const signupBtn={

padding:"10px 18px",
background:
"linear-gradient(135deg,#8B2252,#C03B7A)",
border:"none",
borderRadius:"30px",
color:"white",
cursor:"pointer"

}

const consultBtn={

padding:"12px 20px",
background:
"linear-gradient(135deg,#E8B87A,#C89545)",
border:"none",
borderRadius:"30px",
color:"black",
cursor:"pointer"

}

export default Navbar;