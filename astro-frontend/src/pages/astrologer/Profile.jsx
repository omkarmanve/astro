import { useState } from "react";
import API from "../../services/api";

function Profile() {

const userId=localStorage.getItem("userId");

const [form,setForm]=useState({

name:"",
age:"",
experience:"",
expertise:"",
image:""

});

const handleChange=(e)=>{

setForm({

...form,
[e.target.name]:e.target.value

})

}

const handleSubmit=async(e)=>{

e.preventDefault();

try{

const response=await API.put(

`/users/update/${userId}`,

form

);

alert("Profile Updated Successfully");

console.log(response.data);

}catch(error){

console.log(error);

alert("Error updating profile");

}

}

return(

<div style={{

maxWidth:"500px",
margin:"40px auto",
padding:"20px"

}}>

<h1>Astrologer Profile</h1>

<form onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Enter Name"
value={form.name}
onChange={handleChange}
/>

<br/><br/>

<input
type="number"
name="age"
placeholder="Enter Age"
value={form.age}
onChange={handleChange}
/>

<br/><br/>

<input
type="text"
name="experience"
placeholder="Experience"
value={form.experience}
onChange={handleChange}
/>

<br/><br/>

<input
type="text"
name="expertise"
placeholder="Expertise"
value={form.expertise}
onChange={handleChange}
/>

<br/><br/>

<input
type="text"
name="image"
placeholder="Image URL"
value={form.image}
onChange={handleChange}
/>

<br/><br/>

<button type="submit">

Save Profile

</button>

</form>

</div>

)

}

export default Profile;