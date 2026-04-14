
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Signup() {

const navigate = useNavigate();
  
 useEffect(() => {
    // page load hote hi redirect
    navigate("/");   // 👈 home page
  }, []);

    return ( 
     ""
     );
}

export default Signup;