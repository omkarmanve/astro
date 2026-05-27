import {
  useState,
  useContext
} from "react";

import {
  useNavigate
} from "react-router-dom";

import {
  loginUser
} from "../../services/authService";

import {
  AuthContext
} from "../../context/AuthContext";

function Login() {

  const [form,setForm] = useState({
    email:"",
    password:""
  });

  const { login } =
  useContext(AuthContext);

  const navigate =
  useNavigate();

  const handleChange = (e)=>{

    setForm({
      ...form,
      [e.target.name]:
      e.target.value
    });

  };

  const handleSubmit =
  async (e)=>{

    e.preventDefault();

    try{

      const res =
      await loginUser(form);

      console.log(res);

      login(
        res.user,
        res.token
      );

      // Role Based Redirect

      if(
        res.user.role === "admin"
      ){

        navigate("/admin");

      }

      else if(
        res.user.role === "astrologer"
      ){

        navigate("/astrologer");

      }

      else{

        navigate("/dashboard");

      }

    }
    catch(error){

      console.log(error);

      console.log(
        error.response
      );

      alert(
        error.response?.data?.message
        || "Login failed"
      );

    }

  };

  return (

    <div>

      <h1>Login</h1>

      <form
        onSubmit={handleSubmit}
      >

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          Login
        </button>

      </form>

    </div>

  );

}

export default Login;