import {useState} from "react"
import {register} from "../../services/authService"

function Register(){

const form={
name:"",
email:"",
password:"",
role:"USER"
}

const[data,setData]=useState(form)

const submit=async()=>{

await register(data)

alert("Registered")

}

return(

<div>

<h1>Register</h1>

<input
placeholder="Name"
onChange={(e)=>
setData({...data,name:e.target.value})
}
/>

<input
placeholder="Email"
onChange={(e)=>
setData({...data,email:e.target.value})
}
/>

<input
placeholder="Password"
onChange={(e)=>
setData({...data,password:e.target.value})
}
/>

<select
onChange={(e)=>
setData({...data,role:e.target.value})
}
>

<option>USER</option>

<option>ADMIN</option>

<option>ASTROLOGER</option>

</select>

<button onClick={submit}>
Register
</button>

</div>

)

}

export default Register