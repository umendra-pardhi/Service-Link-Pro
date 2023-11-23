import React, { useState, useEffect } from "react";
import { useLocation,Link } from "react-router-dom";
import { getDatabase, ref, get } from "firebase/database";
import img from "../logo.svg";

const List_sp = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoryParam = queryParams.get("category");
  const [categoryP,setCategory]=useState(categoryParam);

  const [categoryData, setCategoryData] = useState([]);
  const [dataNotFound, setDataNotFound] = useState(false);

  useEffect(() => {
    setCategory(categoryParam);
  }, [categoryP,categoryParam]);

  useEffect(() => {
    const database = getDatabase();
    const dbRef = ref(database, "service_provider");

    get(dbRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          const data = [];
          snapshot.forEach((child) => {
            if (child.val().category === categoryP) {
              data.push({
                key: child.val().uid,
                name: child.val().name,
                category: child.val().category,
                pp: child.val().profile_pic,
                city: child.val().city,
                charges: child.val().charges,

              });
            }
          });

          if (data.length > 0) {
            setCategoryData(data);
          } else {
            setDataNotFound(true);
          }
        } else {
          setDataNotFound(true);
        }
      })
      .catch((error) => {
        console.error(error);
        setDataNotFound(true);
      });
  }, [categoryP,categoryParam]);

  return (
    <div className="container">
      <div className="row p-2 mt-3 text-center">
      <p className="text-light">category</p>
        <h4 className="text-danger">{categoryParam}</h4>
      </div>
      {dataNotFound ? (
        <p
          className="text-center "
          style={{ color: "#fff", margin: "150px 0" }}
        >
          Data not found for the category: {categoryParam}
        </p>
      ) : (
        <div className="row justify-content-center mt-3">
          {categoryData.map((child) => (
            <div className="col-lg-3 col-md-6 col-sm-12 ">
            <div className="mb-4 card shadow f-sp-card border-0 bg-danger">
              <div className="card-body p-0 pt-3">
                <div className="text-center ">
                  <div className="d-flex justify-content-center ">
                    <div>
                      <img
                        src={child.pp}
                        alt=""
                        className="rounded-circle rounded avatar-xl mb-3 "
                        width={150}
                        height={150}
                      />
                    </div>
                  </div>
                  <h4 className="mb-0 text-light">{child.name}</h4>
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
                 
                  <div className="d-flex justify-content-center pt-2">
                    <span>
                    <Link to={"/sp-profile?sp=" + child.key} >  <button className="btn btn-outline-danger">View Profile</button></Link>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          ))}
        </div>
      )}

   

      

    </div>
  );
};

export default List_sp;
