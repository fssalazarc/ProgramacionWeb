import {type ChangeEvent, type FormEvent, useState} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import MyForm1 from "./MyForm1.tsx";
import MyForm2 from "./MyForm2.tsx";

function App() {

  return (
    <>
      <MyForm1/>
        <br/>
        <MyForm2/>
    </>
  )
}

export default App
