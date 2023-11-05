import React, { useState } from 'react';
import logo from "../logo.svg";
import "./login.css";
import { GoogleBtn } from "./Signup";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import {Link,  useNavigate} from 'react-router-dom';


function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();


const Signin=()=>{
const auth = getAuth();
signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    navigate('/');
    
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
  });

}


  return (
    <main class="form-signin w-100 m-auto text-center mt-5 ">
      <form>
        {/* <img class="mb-4" src={logo} alt="" width="72" height="57"/> */}
        <h1 class="h3 mb-5 fw-normal text-light ">Login</h1>

        <div class="form-floating">
          <input
            type="email"
            class="form-control"
            id="floatingInput"
            placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <label for="floatingInput">Email address</label>
        </div>
        <div class="form-floating">
          <input
            type="password"
            class="form-control"
            id="floatingPassword"
            placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
          />
          <label for="floatingPassword">Password</label>
        </div>

        <button class="btn btn-primary w-100 py-2" type="button" onClick={Signin}>
          Sign in
        </button>

        <p className="text-center text-light mt-3">or </p>
        <div className="d-flex justify-content-center">
        <GoogleBtn/>
        </div>
        
        
        
        

        
      </form>
    </main>
  );
}

export default Login;
