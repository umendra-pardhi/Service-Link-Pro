import './Navbar.css';
import React, { useState, useEffect } from "react";
import { getDatabase, ref, get } from "firebase/database";
import { Link } from 'react-router-dom';

function Navbar(props) {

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
            <li className="nav-item dropdown">
              <Link className="nav-link dropdown-toggle" to="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Available Services
              </Link>
              <ul className="dropdown-menu overflow-scroll" style={{ height: '300px', width: 'fit-content' }} aria-labelledby="navbarDropdownMenuLink">


                <Categories />


              </ul>
            </li>
            <li className="nav-item">
              <button type="button" id='btnsignup' className="btn btn-success me-2" data-bs-toggle="modal" data-bs-target="#msignup">SignUp</button>

              {/* </li>
        <li  className="nav-item"> */}
              <Link to={'/login'}><button type="button" className="btn btn-outline-secondary">Login</button></Link>

            </li>


          </ul>
        </div>
      </div>

    </nav>
  );

  {

    const myModal = document.getElementById('msignup');
    const myInput = document.getElementById('btnsignup');

    myModal.addEventListener('shown.bs.modal', () => {
      myInput.focus()
    })
  }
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

        <li><Link className="dropdown-item" to="#">{child.category_title}</Link></li>

      ))}

    </>
  );
};



export default Navbar;