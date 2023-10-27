import app from "../backend/firebase-init";

import React, { useState, useEffect } from "react";
import { getDatabase, ref, get } from "firebase/database";

import { Link } from "react-router-dom";



// all categories
const Home = () => {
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
    <div className="categories m-0 p-0 text-center w-100">
    <h5 className="mt-5">-:Service Categories:-</h5>
    {/* search  */}
    <div className="d-flex justify-content-center mt-3">
          <div>
            <form class="d-flex">
              <input
                class="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button class="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>


      <div className="row m-0 p-0 justify-content-center ">
        {categoryData.map((child) => (
          <div className="col-4 col-sm-3 col-lg-2 col-xl-2 text-center g-3 card pt-3 ms-2 me-2 bg-info-subtle">
          <Link to={'sp?category='+child.category_title} style={{textDecoration:'none',color:'black'}}>
            <div key={child.key }>
              <img
                src={child.category_image} alt={child.category_title} width={100} /> 

              <p>{child.category_title}</p>
            </div>
            </Link>
          </div>
        ))}
      </div>

      <button className="btn btn-success mt-5">Show more..</button>
    </div>

    <Modal/>
    </>
  );
};

// popular categories

const Popularcat = () => {
  const [categoryData2, setCategoryData2] = useState([]);

  useEffect(() => {
    const database2 = getDatabase();
    const dbRef2 = ref(database2, "category");
  

    get(dbRef2)
      .then((snapshot) => {
        if (snapshot.exists()) {
          const data2 = [];
          let count = 0;

          snapshot.forEach((child) => {
            if (count < 5) {
              data2.push({
                key: child.key,
                category_image: child.val().category_image,
                category_title: child.val().category_title,
              });
              count++;
            }
            });
              
          setCategoryData2(data2);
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
    <div className="categories container w-100 p-0 mt-5 text-center">
    <h5>-:popular categories:-</h5>

      <div className="row pc overflow-x-scroll    flex-nowrap justify-content-center">
        {categoryData2.map((child) => (
          <div className="col-6 col-sm-4 col-lg-3 col-xl-3 text-center g-3 card pt-3 ms-2 me-2 bg-info-subtle m-1">
            <div key={child.key}>
              <img
                src={child.category_image} alt={child.category_title} width={100} /> 

              <p>{child.category_title}</p>
            </div>
          </div>
        ))}
      </div>

  
    </div>

    <Modal/>
    </>
  );
};


function Featuredsp(){
  return(
    <div className="w-100 pt-5 bg-danger-subtle card">
    <div className="container ">
       
    </div>

    </div>
  )
}

function Howworks(){
  return(
    <>
      
    </>
  )
}


function Modal(){
  return(
    <>
 <div id="msignup" className="modal" tabindex="-1">
  <div className="modal-dialog">
    <div className="modal-content">
      
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Signup</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div className="modal-body">
        <form action="">
          <input type="text" className="p-2" placeholder="name"/>
        </form>
      </div>
      <div class="modal-footer">
        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal" aria-label="Close">Close</button>
        <button type="button" className="btn btn-primary">Save changes</button>
      </div>

</div>
  </div>
</div>





    </>
  )
}



export  {Home,Popularcat,Featuredsp,Howworks};