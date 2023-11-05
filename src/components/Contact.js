import React from "react";
import img from "../logo.svg";
import "./About.css";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <>
      <div class="jumbotron bg-info-subtle py-5">
        <div class="container top">
          <div className="d-flex justify-content-center align-items-center">
            <div className="flex-column justify-content-center">
              <h1 class="display-3 text-light">CONTACT US</h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item">
                    <Link to="/">Home</Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Contact
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div class="container">
        <div class="m-5 text-center">
          <h2 class="text-info">Contact Information</h2>
        </div>
        <div className="row justify-content-center text-center gap-5">
          <div className="col-4 card p-5 bg-danger text-light border-5">
            <h1 className="text-light">
              <i class="bi bi-envelope-at-fill"></i>
            </h1>
            <h4>Email</h4>
            <p>upardhi9@gmail.com</p>
          </div>
          <div className="col-4 card p-5 bg-danger text-light border-5">
            <h1 className="text-light">
              <i class="bi bi-telephone-fill"></i>
            </h1>
            <h4>Phone number</h4>
            <p>+91 7447564274</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
