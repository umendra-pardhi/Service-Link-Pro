import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
} from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import { Featuredsp, Home, Popularcat } from "./components/Home";
import List_sp from "./components/List_sp";
//import { initializeApp } from "firebase/app";
import { getDatabase, ref, child, get } from "firebase/database";
import Carousal from "./components/Carousal";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}


const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar title="Service Link Pro" />
        <Carousal />
        <Popularcat />
        <Home />
        <Footer />
      </>
    ),
  },
  {
    path: "sp",
    element:
      (
        <>
          <Navbar title="Service Link Pro" />
          <List_sp />
          <Footer />
        </>
      ),
  },
  {
    path: "about",
    element: (
      <>
        <Navbar title="Service Link Pro" />
        <div className="container text-center  ">
          <div className="row">
            <div className="col-6  p-5"></div>
            <div className="col-6  p-5"></div>
          </div>
        </div>
        <Footer />
      </>
    ),
  },
]);


export default App;
