
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleLogout = async () => {
      try {
        const result=await api.get("/user/logout");
        console.log(result.data.message);

        navigate("/",{ replace: true });
      } catch (err) {
        alert(err.response?.data?.message || "Logout failed");
      }
    };

    handleLogout();
  }, [navigate]);

  return <h2>Logging out...</h2>;
}

export default Logout;
