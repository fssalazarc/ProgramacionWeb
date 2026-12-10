import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {Route, Routes} from "react-router-dom";
import Form1 from "./pages/Form1.tsx";
import Form2 from "./pages/Form2.tsx";
import Form3 from "./pages/Form3.tsx";

function App() {

  return (
    <>
      <Routes>
        <Route path={"/"} element={<Form3/>}></Route>
          <Route path={"/Form2"} element={<Form2/>}></Route>
      </Routes>
    </>
  )
}

export default App
