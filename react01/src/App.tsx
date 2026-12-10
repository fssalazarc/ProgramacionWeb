import './App.css'
import HolaMundo from "./HolaMundo.tsx";
import HolaMundo2 from "./HolaMundo2.tsx";

function App() {

  return (
    <>
      <HolaMundo name={"Sebastian"}/>
        <HolaMundo2 name={"hola2"} age={5}/>
    </>
  )
}
export default App
