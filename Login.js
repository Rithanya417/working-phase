import React from "react";
import "./Login";
import './Login.css';
const Samplelogin=()=>{
  return(
    <>
      <div className="Login-card">
      <h1>Login with email</h1>
      <form className="set"> 
            ✉︎<input type="email"placeholder='Enter your email'/><br></br><br></br>
            🔒<input type="password" placeholder='Enter your password'/><br></br>
            🔢<input type="number"placeholder="Enter your number"/><br></br>
           🗓️ <input type="month"pattern="Enter your month"/><br></br>
            <a href='#'className="forget">Forget password?</a><br></br><br></br>
            <div><button>Login</button></div>
           </form>
           </div>
    </>
  )
}

export default Samplelogin;