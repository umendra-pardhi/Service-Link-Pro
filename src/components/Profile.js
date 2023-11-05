import img from '../logo.svg'
import React, { useState, useEffect } from "react";
import { useLocation,Link } from "react-router-dom";
import { getDatabase, ref, get } from "firebase/database";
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
 <div className="container text-light">
      <div className="text-center ">
        <h1>Profile Info</h1>
      </div>

      

      {spProfile.map((child) => (
      <div className="col-lg-3 col-md-6 col-sm-12 ">
            <div className="mb-4 card shadow f-sp-card border-0 bg-danger">
              <div className="card-body p-0 pt-3">
                <div className="text-center ">
                  <div className="d-flex justify-content-center ">
                    <div>
                      <img
                        src={img}
                        alt=""
                        className="rounded-circle rounded avatar-xl mb-3 "
                        width={150}
                        height={150}
                      />
                    </div>
                  </div>
                  <h4 className="mb-0">{child.name}</h4>
                  <p className="mb-0 fs-6 text-info">{child.category}</p>
                </div>
                <div className="bg-danger-subtle p-3 pt-0 rounded-bottom text-danger">
                  <div className="d-flex justify-content-between border-bottom border-danger py-2 mt-4">
                    <span>
                      <i className="bi bi-geo-alt-fill"></i> {child.city}
                    </span>
                    <span className="">
                      <i className="bi bi-currency-rupee"></i> {child.charges}
                      /hr
                    </span>
                  </div>
                  <div className="d-flex justify-content-between border-bottom border-danger py-2">
                    <span>Rating :</span>
                    <span className="text-warning">4.6</span>
                  </div>
                  <div className="d-flex justify-content-center pt-2">
                    <span>
                      <button className="btn btn-outline-danger">View Profile</button>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

      ))
      }
      

      <div className="profile-info-body">
        <div className="profile-info-section">
          <h2>Personal Info</h2>
          <ul>
            <li>Name: John Doe</li>
            <li>Age: 30</li>
            <li>Location: San Francisco, CA</li>
          </ul>
        </div>
        <div className="profile-info-section">
          <h2>Professional Info</h2>
          <ul>
            <li>Occupation: Software Engineer</li>
            <li>Company: Google</li>
            <li>Years of Experience: 5</li>
          </ul>
        </div>
        <div className="profile-info-section">
          <h2>Contact Info</h2>
          <ul>
            <li>Email: john.doe@gmail.com</li>
            <li>Phone: (123) 456-7890</li>
            <li>LinkedIn: linkedin.com/in/johndoe</li>
          </ul>
        </div>
      </div>
    </div>

  

        </>
    )



  }

export default Profile;