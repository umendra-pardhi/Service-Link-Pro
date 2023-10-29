import React from "react";
import img from '../logo.svg'

function Contact() {

              
    return (
        <>
        <div className="row p-5">
<div class="col-lg-3 col-md-6 col-sm-12">
  <div class="mb-4 card">
    <div class="card-body">
      <div class="text-center">
        <img
          src={img}
          alt=""
          class="rounded-circle avatar-xl mb-3"
        />
        <h4 class="mb-0">Jenny Wilson</h4>
        <p class="mb-0 fs-6 text-muted">Front-end Developer, Designer</p>
      </div>
      <div class="d-flex justify-content-between border-bottom py-2 mt-4">
        <span>Students</span><span class="text-dark">50,274</span>
      </div>
      <div class="d-flex justify-content-between border-bottom py-2">
        <span>Instructor Rating</span
        ><span class="text-warning"
          >4.6
         
        </span>
      </div>
      <div class="d-flex justify-content-between pt-2">
        <span>Courses</span><span class="text-dark">6 </span>
      </div>
    </div>
  </div>
</div>
</div>

        </>

    );
}

export default Contact;