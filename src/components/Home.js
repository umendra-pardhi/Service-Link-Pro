import app from "../backend/firebase-init";

import React, { useState, useEffect } from "react";
import { getDatabase, ref, get } from "firebase/database";

import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


// all categories
// const Home = () => {
//   const [categoryData, setCategoryData] = useState([]);

//   useEffect(() => {
//     const database = getDatabase();
//     const dbRef = ref(database, "category");

//     get(dbRef)
//       .then((snapshot) => {
//         if (snapshot.exists()) {
//           const data = [];
//           snapshot.forEach((child) => {
//             data.push({
//               key: child.key,
//               category_image: child.val().category_image,
//               category_title: child.val().category_title,
//             });
//           });
//           setCategoryData(data);
//         } else {
//           console.log("No data available");
//         }
//       })
//       .catch((error) => {
//         console.error(error);
//       });
//   }, []);

//   return (
//     <>
//       <div className="categories m-0 p-0 text-center w-100">
//         <h5 className="mt-5">-: ALL SERVICES :-</h5>
//         {/* search  */}
//         <div className="d-flex justify-content-center mt-3 p-3">
//           <div>
//             <form className="d-flex">
//               <input
//                 className="form-control me-2"
//                 type="search"
//                 placeholder="Search"
//                 aria-label="Search"
//               />
//               <button className="btn btn-outline-success" type="submit">
//                 Search
//               </button>
//             </form>
//           </div>
//         </div>

//         <div className="row m-0 p-0 justify-content-center ">
//           {categoryData.map((child) => (
//             <div className="col-5 col-sm-3 col-lg-2 col-xl-2 text-center g-3 card pt-3 ms-2 me-2 bg-info-subtle sp-category-card">
//               <Link
//                 to={"sp?category=" + child.category_title}
//                 style={{ textDecoration: "none", color: "black" }}
//               >
//                 <div key={child.key}>
//                   <img
//                     src={child.category_image}
//                     alt={child.category_title}
//                     width={100}
//                   />

//                   <p>{child.category_title}</p>
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>

//         <button className="btn btn-success mt-5">Show more..</button>
//       </div>

//       <Modal />
//     </>
//   );
// };



// const Home = () => {
//   const [categoryData, setCategoryData] = useState([]);
//   const [displayCount, setDisplayCount] = useState(10); // Number of items to display initially
//   const [showMore, setShowMore] = useState(false);

//   useEffect(() => {
//     const database = getDatabase();
//     const dbRef = ref(database, 'category');

//     get(dbRef)
//       .then((snapshot) => {
//         if (snapshot.exists()) {
//           const data = [];
//           snapshot.forEach((child) => {
//             data.push({
//               key: child.key,
//               category_image: child.val().category_image,
//               category_title: child.val().category_title,
//             });
//           });
//           setCategoryData(data);
//         } else {
//           console.log('No data available');
//         }
//       })
//       .catch((error) => {
//         console.error(error);
//       });
//   }, []);

//   const loadMore = () => {
//     setShowMore(true);
//     // Display all items
//     setDisplayCount(categoryData.length);
//   };

//   const loadLess = () => {
//     setShowMore(false);
//     // Revert to displaying only the initial count
//     setDisplayCount(10);
//   };

//   return (
//     <>
//       <div className="categories m-0 p-0 text-center w-100">
//         <h5 className="mt-5">-: ALL SERVICES :-</h5>
//         {/* search */}
//         <div className="d-flex justify-content-center mt-3 p-3">
//           <div>
//             <form className="d-flex">
//               <input
//                 className="form-control me-2"
//                 type="search"
//                 placeholder="Search"
//                 aria-label="Search"
//               />
//               <button className="btn btn-outline-success" type="submit">
//                 Search
//               </button>
//             </form>
//           </div>
//         </div>

//         <div className="row m-0 p-0 justify-content-center">
//           {categoryData.slice(0, displayCount).map((child) => (
//             <div
//               className="col-5 col-sm-3 col-lg-2 col-xl-2 text-center g-3 card pt-3 ms-2 me-2 bg-info-subtle sp-category-card"
//               key={child.key}
//             >
//               <Link to={`sp?category=${child.category_title}`} style={{ textDecoration: 'none', color: 'black' }}>
//                 <div>
//                   <img src={child.category_image} alt={child.category_title} width={100} />
//                   <p>{child.category_title}</p>
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>

//         {categoryData.length > 10 && (
//           <div className="d-flex justify-content-center">
//             {showMore ? (
//               <button className="btn btn-success mt-5" onClick={loadLess}>
//                 Show Less
//               </button>
//             ) : (
//               <button className="btn btn-success mt-5" onClick={loadMore}>
//                 Show More..
//               </button>
//             )}
//           </div>
//         )}
//       </div>

//       <Modal />
//     </>
//   );
// };



const Home = () => {
  const [categoryData, setCategoryData] = useState([]);
  const [displayCount, setDisplayCount] = useState(10); // Number of items to display initially
  const [showMore, setShowMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const database = getDatabase();
    const dbRef = ref(database, 'category');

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
          console.log('No data available');
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const loadMore = () => {
    setShowMore(true);
    setDisplayCount(categoryData.length);
  };

  const loadLess = () => {
    setShowMore(false);
    setDisplayCount(10);
  };

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
  };

  const filteredCategories = categoryData.filter((category) => {
    return category.category_title.toLowerCase().includes(searchQuery);
  });

  return (
    <>
      <div className="categories m-0 p-0 text-center w-100">
        <h5 className="mt-5">-: ALL SERVICES :-</h5>
        {/* search */}
        <div className="d-flex justify-content-center mt-3 p-3">
          <div>
            <form className="d-flex">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search Services"
                aria-label="Search"
                onChange={handleSearch}
                value={searchQuery}
              />
            </form>
          </div>
        </div>

        <div className="row m-0 p-0 justify-content-center">
          {filteredCategories.slice(0, displayCount).map((child) => (
            <div
              className="col-5 col-sm-3 col-lg-2 col-xl-2 text-center g-3 card pt-3 ms-2 me-2 bg-info-subtle sp-category-card"
              key={child.key}
            >
              <Link to={`sp?category=${child.category_title}`} style={{ textDecoration: 'none', color: 'black' }}>
                <div>
                  <img src={child.category_image} alt={child.category_title} width={100} />
                  <p>{child.category_title}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {filteredCategories.length > 10 && (
          <div className="d-flex justify-content-center">
            {showMore ? (
              <button className="btn btn-success mt-5" onClick={loadLess}>
                Show Less
              </button>
            ) : (
              <button className="btn btn-success mt-5" onClick={loadMore}>
                Show More..
              </button>
            )}
          </div>
        )}
      </div>

      <Modal />
    </>
  );
};






// popular categories

// const Popularcat = () => {
//   const [categoryData2, setCategoryData2] = useState([]);

//   useEffect(() => {
//     const database2 = getDatabase();
//     const dbRef2 = ref(database2, "category");

//     get(dbRef2)
//       .then((snapshot) => {
//         if (snapshot.exists()) {
//           const data2 = [];
//           let count = 0;

//           snapshot.forEach((child) => {
//             if (count < 5) {
//               data2.push({
//                 key: child.key,
//                 category_image: child.val().category_image,
//                 category_title: child.val().category_title,
//               });
//               count++;
//             }
//             });

//           setCategoryData2(data2);
//         } else {
//           console.log("No data available");
//         }
//       })
//       .catch((error) => {
//         console.error(error);
//       });
//   }, []);

//   return (
//     <>
//     <div className="categories container w-100 p-0 mt-5 text-center">
//     <h5>-:popular categories:-</h5>

//       <div className="row pc overflow-x-scroll    flex-nowrap justify-content-center">
//         {categoryData2.map((child) => (
//           <div className="col-6 col-sm-4 col-lg-3 col-xl-3 text-center g-3 card pt-3 ms-2 me-2 bg-info-subtle m-1">
//             <div key={child.key}>
//               <img
//                 src={child.category_image} alt={child.category_title} width={100} />

//               <p>{child.category_title}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//     </div>

//     <Modal/>
//     </>
//   );
// };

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

  var settings = {
    centerMode: true,
    centerPadding: "60px",
    slidesToShow: 3,
    autoplay: true,
    autoplaySpeed: 2000,

    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: "40px",
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: "40px",
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="categories ps pt-5 pb-5 p-lg-5 p-md-5">
      <h5>-: POPULAR SERVICES :-</h5>
      <Slider {...settings} className="container-fluid p-0  text-center">
        {categoryData2.map((child) => (
          <div className="card bg-info-subtle mt-3 p-1 text-center h-100 p-sp-card">
            <Link
              to={"sp?category=" + child.category_title}
              style={{ textDecoration: "none", color: "black" }}
            >
              <div
                className="row justify-content-center align-items-center h-100"
                key={child.key}
              >
                <div className="col-12 col-lg-4 text-center">
                  <div className="d-flex justify-content-center">
                    <div>
                    
                  <img
                    className=""
                    src={child.category_image}
                    alt={child.category_title}
                    width={100}
                  />
                    
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-8">
                  <p>{child.category_title}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </Slider>

      <Modal />
    </div>
  );
};

function Featuredsp() {
  const [fspData, setfspData] = useState([]);

  useEffect(() => {
    const database2 = getDatabase();
    const dbRef2 = ref(database2, "service_provider");

    get(dbRef2)
      .then((snapshot) => {
        if (snapshot.exists()) {
          const data = [];
          let count = 0;

          snapshot.forEach((child) => {
            if (count < 5) {
              data.push({
                key: child.key,
                name: child.val().name,
                category: child.val().category,
                pp: child.val().profile_pic,
                city: child.val().city,
                charges: child.val().charges,
              });
              count++;
            }
          });

          setfspData(data);
        } else {
          console.log("No data available");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  var settings = {
    centerMode: true,
    centerPadding: "60px",
    slidesToShow: 4,
    autoplay: true,
    autoplaySpeed: 2000,

    responsive: [
      {
        breakpoint: 1080,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: "40px",
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: "40px",
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: "40px",
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="f-sp pt-5 pb-5 p-lg-5 p-md-5">
      <h5>-: FEATURED SERVICE PROVIDER :-</h5>
      <Slider {...settings} className="container-fluid p-0  text-center">
        {fspData.map((child) => (
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="mb-4 card shadow f-sp-card ">
              <div className="card-body">
                <div className="text-center ">
                  <div className="d-flex justify-content-center">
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
                  <h4 className="mb-0">{child.name}</h4>
                  <p className="mb-0 fs-6 text-info">{child.category}</p>
                </div>
                <div className="d-flex justify-content-between border-bottom py-2 mt-4">
                  <span>
                    <i className="bi bi-geo-alt-fill"></i> {child.city}
                  </span>
                  <span className="text-white">
                    <i className="bi bi-currency-rupee"></i> {child.charges}/hr
                  </span>
                </div>
                <div className="d-flex justify-content-between border-bottom py-2">
                  <span>Rating :</span>
                  <span className="text-warning">4.6</span>
                </div>
                <div className="d-flex justify-content-center pt-2">
                  <span>
                    <button className="btn btn-outline-light">Hire Me</button>{" "}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

function Howworks() {
  return (
    <>
      <section className="how-works text-light bg-danger p-5 mt-5">
        <div className="container">
          <div className="pb-5 text-center">
            <h4 className="text-light">-: How ServiceProLink Works :-</h4>
          </div>
          <div className="row align-items-center justify-content-center ">
            <div className="hw-card col-lg-3 text-center rounded-2 shadow pt-3 pb-3 m-2">
            <h1 className="text-center text-light-emphasis">
                  1
                </h1>
              <div className="w-100 d-flex justify-content-center ">
              
                <div className="img-back rounded-circle bg-dark rounded-circle  avatar-xl mb-3 ">
                
                  <img
                    src="https://aonetheme.com/service-finder-demo4/wp-content/uploads/2021/12/1.png"
                    alt=""
                    className=" "
                  />
                </div>
              </div>

              <h4>Describe Your Task</h4>
              <p>
                This helps us determine which Taskers are best for your job.
              </p>
            </div>

            <div className="hw-card col-lg-4 text-center rounded-2 shadow pt-3 pb-3 m-2">
            <h1 className="text-center text-light-emphasis">
                  2
                </h1>
              <div className="w-100 d-flex justify-content-center ">
                <div className="img-back rounded-circle bg-dark rounded-circle  avatar-xl mb-3 ">
                  <img
                    src="http://aonetheme.com/service-finder-demo4/wp-content/uploads/2021/12/2.png"
                    alt=""
                    className=" "
                  />
                </div>
              </div>

              <h4>Choose a Tasker</h4>
              <p>
                This helps us determine which Taskers are best for your job.
              </p>
            </div>

            <div className="hw-card col-lg-3 text-center rounded-2 shadow pt-3 pb-3 m-2">
            <h1 className="text-center text-light-emphasis">
                  3
                </h1>
              <div className="w-100 d-flex justify-content-center ">
                <div className="img-back rounded-circle bg-dark rounded-circle  avatar-xl mb-3 ">
                  <img
                    src="https://aonetheme.com/service-finder-demo4/wp-content/uploads/2021/12/3.png"
                    alt=""
                    className=" "
                  />
                </div>
              </div>

              <h4>Live Smarter</h4>
              <p>
                This helps us determine which Taskers are best for your job.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Modal() {
  return (
    <>
      <div id="msignup" className="modal" tabindex="-1">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Signup
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="modal-body">
              <form action="">
                <input type="text" className="p-2" placeholder="name" />
              </form>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                Close
              </button>
              <button type="button" className="btn btn-primary">
                Save changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export { Home, Popularcat, Featuredsp, Howworks };
