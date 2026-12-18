import React,{useState} from "react"
import api from "../api";
import { useNavigate } from "react-router-dom";

const Register= ()=>{
    const[email,setEmail] =useState("")
    const[password,setPassword]= useState("")
    const[message,setMessage]=useState("");
    const navigate = useNavigate()

    const handleRegister= async (e)=>{
        e.preventDefault();
        try{
            const res= await fetch("http://localhost:8080/api/users/login",{method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify({email,password})
            });
        if(res.ok){
          localStorage.setItem("isLoggedIn","true")
          window.dispatchEvent(new Event("login"))
            setMessage("Login Successful");
        setEmail("")
        setPassword("")
        setTimeout(() => navigate("/ProductCatalog"), 1000);
        }
        else{
            const error= await res.text()
            setMessage("error")
        }
        }catch(err){
                setMessage(err.message)
        }
    }
    return(
         <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <div className="card shadow">
        <div className="card-body">
          <h3 className="text-center mb-4 text-primary">Login</h3>
          <form onSubmit={handleRegister}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-100" >
              Login 
            </button>
          </form>
          {message && (
            <div className="alert alert-info mt-3 text-center">{message}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;