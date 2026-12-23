import React from "react";
import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
function Login() {
  const url = `${import.meta.env.VITE_API_URL}/api/login`;
  const navigate = useNavigate();
  // usestate to store input data
  const [userdata, setUserdata] = useState({
    email: "",
    password: "",
  });
  //   function to send data to backend
  async function sendData(e) {
    e.preventDefault();
    try {
      const request = await axios.post(url, userdata);
      // store token
      const token = request.data.token;
      if (token) {
        localStorage.setItem("token", token);
      }
      // redirect page to profile
      navigate("/profile");
    } catch (error) {
      if (error.response) {
        let err = error.response.data;
        alert(err.message);
      }
    }
  }
  //   function to handle inputs
  function handleInputs(e) {
    const { name, value } = e.target;
    setUserdata({ ...userdata, [name]: value });
  }
  return (
    <div className="login-form">
      <h1>Login Page</h1>
      <form>
        <input
          type="email"
          placeholder="Enter Email"
          value={userdata.email}
          name="email"
          onChange={handleInputs}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={userdata.password}
          name="password"
          onChange={handleInputs}
        />
        <button id="login-button" onClick={sendData}>
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
