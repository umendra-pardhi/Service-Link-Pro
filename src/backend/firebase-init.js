import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCB0U796SaW47uUl4W5De5nClEodS8ctzs",
  authDomain: "service-link-pro.firebaseapp.com",
  databaseURL: "https://service-link-pro-default-rtdb.firebaseio.com",
  projectId: "service-link-pro",
  storageBucket: "service-link-pro.appspot.com",
  messagingSenderId: "1034251472000",
  appId: "1:1034251472000:web:1cbeb763f736e8e7f72a65",
  measurementId: "G-598R0BCTTZ"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


// export default initializeApp;