import React, { useState } from "react";
import "./Signup.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Signup() {
  const url = `${import.meta.env.VITE_API_URL}/api/signup`;
  const navigate = useNavigate();
  // usestate to store input data
  const [userdata, setUserdata] = useState({
    username: "",
    email: "",
    password: "",
  });
  //   function to send data to backend
  async function sendData(e) {
    e.preventDefault();
    try {
      const request = await axios.post(url, userdata);
      console.log("output:", request.data);
      navigate("/login", { replace: true });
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
    <div className="signup-form">
      <h1>Signup Page</h1>
      <form>
        <input
          type="text"
          placeholder="Enter Username"
          value={userdata.username}
          name="username"
          onChange={handleInputs}
        />
        <input
          type="email"
          placeholder="Enter Email"
          unique="true"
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
        <button id="signup-button" onClick={sendData}>
          Signup
        </button>
      </form>
    </div>
  );
}

export default Signup;
