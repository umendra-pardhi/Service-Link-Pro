import app from '../backend/firebase-init'

import React, { useState, useEffect } from 'react';
import { getDatabase, ref, get } from 'firebase/database';
import { useSearchParams } from "react-router-dom";


const List_sp = () => {

  const [searchParams] = useSearchParams();
  const [categoryData, setCategoryData] = useState([]);
  
  useEffect(() => {
   
    const database = getDatabase();
    const dbRef = ref(database, 'service_provider');

    get(dbRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          const data = [];
          snapshot.forEach((child) => {
            if(child.category){
            data.push({
              key: child.key,
              category: child.val().category,
              name: child.val().name,
            });

          }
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
    <div className='container'>

    <h1>bhjghjg {searchParams.category}</h1>
    <div className="row justify-content-center">
    
      {categoryData.map((child) => (
        <div className="col-4 col-sm-3 col-lg-2 col-xl-2  text-center g-3 card pt-3 ms-2 me-2 bg-info-subtle">
        <div key={child.key}>
          <a href={`?post=${child.key}`}>
            {child.name}
          </a>
          <p>{child.category}</p>
        </div>
        </div>
      ))}
      </div>
    
    </div>
  );
};

export default List_sp;

