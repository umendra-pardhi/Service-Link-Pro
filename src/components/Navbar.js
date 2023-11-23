import './Navbar.css';
import React, { useState, useEffect } from "react";
import { getDatabase, ref, get } from "firebase/database";
import { Link } from 'react-router-dom';
import {getAuth,onAuthStateChanged, signOut } from "firebase/auth";

function Navbar(props) {
  
  const auth = getAuth();
  const [user, setUser] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is logged in
        setUser(user);
      } else {
        // No user is logged in
        setUser(null);
      }
    });
  }, [auth]);

  return (

    <nav className="navbar navbar-expand-lg navbar-dark p-3">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/" >Service Link Pro.</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNavDropdown">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About Us</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact Us</Link>
            </li>
            <li className="nav-item dropdown all-services-drop">
              <Link className="nav-link dropdown-toggle" to="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Available Services
              </Link>
              <ul className="dropdown-menu overflow-scroll" style={{ height: '300px', width: 'fit-content' }} aria-labelledby="navbarDropdownMenuLink">


                <Categories />


              </ul>
            </li>
            <li className="nav-item">
            
            {user ? (
              // User is logged in, show Logout button
              <>
              <div class="user-profile">
              
 <Link className='nav-link dropdown-toggle' to='#'>My Profile</Link>
  <div class="dropdown-menu">
    <a href="#">Profile</a>
    <a href="#">Settings</a>
    <a href="#"><button className='btn btn-danger' onClick={() => signOut(auth)}>Logout</button></a>
  </div>
</div>

              

              </>
            ) : (
              // User is not logged in, show Sign Up and Login buttons
              <>
                <Link to="/signup">
                  <button type="button" id='btnsignup' className="btn btn-light me-2">Sign Up</button>
                </Link>
                <Link to="/login">
                  <button type="button" className="btn btn-outline-light">Login</button>
                </Link>
              </>
            )}
            

            </li>


          </ul>
        </div>
      </div>

    </nav>
  );

  
}

function myMenuFunction() {
  var i = document.getElementById("navMenu");

  if (i.className === "nav-menu") {
    i.className += " responsive";
  } else {
    i.className = "nav-menu";
  }
}


const Categories = () => {
  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    const database = getDatabase();
    const dbRef = ref(database, "category");

    get(dbRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          const data = [];
          snapshot.forEach((child) => {
            data.push({
              key: child.key,
              category_image: child.val().category_image,
              category_title: child.val().category_title,
            });
          });
          setCategoryData(data);
        } else {
          console.log("No data available");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <>

      {categoryData.map((child) => (

        <li><Link to={`/sp?category=${child.category_title}`} className="dropdown-item"  >{child.category_title}</Link></li>

      ))}

    </>
  );
};



export default Navbar;