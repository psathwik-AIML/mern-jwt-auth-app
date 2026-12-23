import axios from "axios";
import "./Profile.css";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const url = `${import.meta.env.VITE_API_URL}/api/profile`;
function profile() {
  // store data
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    sendBack();
  }, [navigate]);
  async function sendBack() {
    {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login", { replace: true });
        return;
      }
      try {
        const req = await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser(req.data.userData);
      } catch (error) {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
      }
    }
  }
  return (
    <div>
      <h1>Profile Page</h1>
      <div className="box">
        <h3>{user?.username}</h3>
        <p>{user?.email}</p>
      </div>
    </div>
  );
}

export default profile;
