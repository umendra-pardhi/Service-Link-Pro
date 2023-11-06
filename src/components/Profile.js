import img from '../logo.svg'
import React, { useState, useEffect } from "react";
import { useLocation,Link } from "react-router-dom";
import { getDatabase, ref, get } from "firebase/database";
import './Profile.css';
function Profile(){

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const sp_key = queryParams.get("sp");
    const [spProfile, setspProfile] = useState([]);

    useEffect(() => {
      const database = getDatabase();
      const dbRef = ref(database, "service_provider");
  
      get(dbRef)
        .then((snapshot) => {
          if (snapshot.exists()) {
            const data = [];
            snapshot.forEach((child) => {
              if (child.val().uid === sp_key) {
                data.push({
                  key: child.key,
                  name: child.val().name,
                  category: child.val().category,
                  pp: child.val().profile_pic,
                  city: child.val().city,
                  charges: child.val().charges,
                  description: child.val().description,
                  location: child.val().location,
  
                });
              }
            });
  setspProfile(data);
           
          } 
        })
        .catch((error) => {
          console.error(error);
  
        });
    }, [sp_key]);
  



    return(
        <>
 <div className="container text-light flex-column align-items-center justify-content-center vsp-profile mt-5">
      <div className="text-center ">
        {/* <h1>Profile Info</h1> */}
      </div>

      

      {spProfile.map((child) => (
        <div class="card">
  <div class="left-container">
    <img src={child.pp} alt="Profile Image"/>
    <h2 class="gradienttext">{child.name}</h2>
    <p>{child.category}</p>
  </div>
  <div class="right-container text-start">
    <h3 class="gradienttext">Profile Details</h3>
    <table>
        <tr>
            <td>Name :</td>
            <td>{child.name}</td>
          </tr>
      <tr>
        <td>Description:</td>
        <td>{ child.description}</td>
      </tr>
      <tr>
        <td>Charges :</td>
        <td>{child.charges}</td>
      </tr>
      <tr>
        <td>Address :</td>
        <td>{child.location}</td>
      </tr>
      <tr>
        <td>City :</td>
        <td>{child.city}</td>
      </tr>
      
    </table>
    <div className='w-100 text-center'>
      <button className="btn btn-warning ">Hire me</button>
      </div>
  </div>




</div>

      ))
      }
      
    </div>

    

        </>
    )



  }

export default Profile;