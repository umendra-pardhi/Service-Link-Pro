import React, { useState } from 'react';
import { getAuth, createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { getDatabase, ref, set } from "firebase/database";
import './login.css';
import {Link,  useNavigate} from 'react-router-dom';

function Signup() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();


const CreateAccount=()=>{

  const database = getDatabase();
const auth = getAuth();
// createUserWithEmailAndPassword(auth, email, password)
//   .then((userCredential) => {
//     // Signed up 
//     const user = userCredential.user;
//     console.log(user);
//     writeUserData(user.uid,name,email,phone,password);
//     navigate('/');
//     // ...
//   })
//   .catch((error) => {
//     const errorCode = error.code;
//     const errorMessage = error.message;
//     console.log(errorMessage);
//     // ..
//   });

createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    writeUserData(user.uid,name,email,phone,password);
    navigate('/');

    sendEmailVerification(user)
      .then(() => {
        // Email verification sent!
        let msg = 'An email verification link has been sent to ' + user.email;
        // document.querySelector('.success.email_msg').innerHTML=msg;
        alert(msg)

        
      });
  })
  .catch((error) => {
    // document.querySelector('.error.reg_error').innerHTML = error.message;
alert(error.message) 
  });


}



function writeUserData(userId, name, email, phone,password) {
  const db = getDatabase();
  set(ref(db, 'users/' + userId), {
    name: name,
    email: email,
    phone_number : phone,
    password : password
  });
}

  return (

    <main class="form-signup w-100 m-auto text-center mt-5 ">
      <form>
        {/* <img class="mb-4" src={logo} alt="" width="72" height="57"/> */}
        <h1 class="h3 mb-5 fw-normal text-light ">Signup</h1>

        <div className="alertPlaceholder"></div>

        <button type='button' id="liveAlertBtn">Show Alert</button>
        
        <FormInput type="text" id="name" label="name" value={name} onChange={(e) => setName(e.target.value)} />
        <FormInput type="email" id="email"  label="email address"  value={email} onChange={(e) => setEmail(e.target.value)} />
        <FormInput type="tel" id="phoneno"  label="phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <FormInput type="text" id="location"  label="address"/>
        <FormInput type="password" id="password"  label="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        
        <LocationGetter/>
        <button class="btn btn-primary w-100 py-2" type="button" onClick={CreateAccount}>Sign up</button>

        <p className="text-center text-light mt-3">or </p>
        <GoogleBtn />
      </form>
    </main>



  )
}

const GoogleBtn = () => {
  return (
    <div className="d-flex justify-content-center">
      <button class="btn-primary d-flex btn p-0 pe-2 border-0 align-items-center" type='button'>
        <div class="bg-light p-2 rounded-start">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" />
        </div>
        <div className="ms-2">
          Continue with Google
        </div>
      </button>
    </div>
  )
}

const FormInput = (props) => {
  return (
    <div className="form-floating m-2">
      <input
        type={props.type}
        className="form-control"
        id={props.id}
        placeholder={props.label}
        required
        {...props}
      />
      <label for={props.id} >{props.label}</label>
    </div>
  )

}



function LocationGetter() {
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [address, setAddress] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleGetLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          setLatitude(position.coords.latitude);
          setLongitude(position.coords.longitude);
          setErrorMessage('');

          try {
            const response = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=21.146633,79.088860&key=AIzaSyDi-TgEwyH4gp57sFlwDujIX9JtKcT7CXU`);
            if (response.ok) {
              const data = await response.json();
              setAddress(data.results[0].formatted_address);
            } else {
              setErrorMessage('Failed to fetch address data.');
            }
          } catch (error) {
            setErrorMessage(`Error fetching address data.`);
          }
        },
        (error) => {
          setErrorMessage(`Error: ${error.message}`);
        }
      );
    } else {
      setErrorMessage('Geolocation is not supported in this browser.');
    }
  };

  return (
    <div>
      <button onClick={handleGetLocation} type='button'>Get My Location</button>
      <p>
        Latitude: {latitude}
        <br />
        Longitude: {longitude}
        <br />
        Address: {address}
      </p>
      <p>{errorMessage}</p>
    </div>
  );
}





export { Signup, GoogleBtn };