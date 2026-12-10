import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Link } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import Home from "./pages/Home.tsx";
import Contact from "./pages/Contact.tsx";

function App() {

  return (
    <>
      <nav>
        <Link to={"/"}>Home</Link>
        |
        <Link to={"/contact/test1"}>Contact1</Link>
        |
        <Link to={"/contact/test2"}>Contact2</Link>
      </nav>
      <br/>
        <Routes>
          <Route path={"/"} element={<Home/>} />
          <Route path={"/contact/:name"} element={<Contact/>} />
        </Routes>

    </>
  )
}

export default App
