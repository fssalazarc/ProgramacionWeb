import './App.css'
import {Route, Routes} from "react-router-dom";
import NavBar from "./components/NavBar.tsx";
import Home from "./pages/Home.tsx";
import Post from "./pages/Posts.tsx";
import PostDetail from "./pages/PostDetail.tsx";
import Todos from "./pages/Todos.tsx";
import TodoDetail from "./pages/TodoDetail.tsx";

function App() {

  return (
    <>
        <NavBar/>
     <Routes>
        <Route path={"/"} element={<Home/>}/>
         <Route path={"/posts"} element={<Post/>} />
         <Route path={"/posts/:id"} element={<PostDetail/>}></Route>
         <Route path={"/todos"} element={<Todos/>}/>
         <Route path={"/todos/:id"} element={<TodoDetail/>}/>

     </Routes>

    </>
  )
}

export default App
