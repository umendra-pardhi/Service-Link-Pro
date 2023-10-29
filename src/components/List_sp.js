import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getDatabase, ref, get } from 'firebase/database';


const List_sp = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoryParam = queryParams.get('category');

  const [categoryData, setCategoryData] = useState([]);
  const [dataNotFound, setDataNotFound] = useState(false);

  useEffect(() => {
    const database = getDatabase();
    const dbRef = ref(database, 'service_provider');

    get(dbRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          const data = [];
          snapshot.forEach((child) => {
            if (child.val().category === categoryParam) {
              data.push({
                key: child.key,
                category: child.val().category,
                name: child.val().name,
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
  }, [categoryParam]);

  return (
    <div className="container">
      {dataNotFound ? (
        <p className='text-center ' style={{color:"#fff" , margin:'150px 0'}}>Data not found for the category: {categoryParam}</p>
      ) : (
        <div className="row justify-content-center">
          {categoryData.map((child) => (
            <div className="col-4 col-sm-3 col-lg-2 col-xl-2 text-center g-3 card pt-3 ms-2 me-2 bg-info-subtle" key={child.key}>
              <a href={`?post=${child.key}`}>{child.name}</a>
              <p>{child.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default List_sp;
