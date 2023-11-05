import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
} from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import { Featuredsp, Home, Popularcat,Howworks } from "./components/Home";
import List_sp from "./components/List_sp";
//import { initializeApp } from "firebase/app";
import { getDatabase, ref, child, get } from "firebase/database";
import Carousal from "./components/Carousal";
import Footer from "./components/Footer";
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login';
import {Signup } from './components/Signup';
import Profile from "./components/Profile";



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
        
        <Howworks/>
        <Featuredsp />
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
        <About/>
        <Footer />
      </>
    ),
  },
  {
    path: "contact",
    element:(
      <>
        <Navbar title="Service Link Pro" />
        <Contact/>
        <Footer />
      </>
    )
  },

{
    path: "login",
    element:(
      <>
        <Navbar title="Service Link Pro" />
        <Login/>
        <Footer />
      </>
    )
  },
  {
    path: "signup",
    element:(
      <>
        <Navbar title="Service Link Pro" />
        <Signup/>
        <Footer />
      </>
    )
  },
  {
    path: "sp-profile",
    element:(
      <>
        <Navbar title="Service Link Pro" />
        <Profile/>
        <Footer />
      </>
    )
  },
]);


export default App;
