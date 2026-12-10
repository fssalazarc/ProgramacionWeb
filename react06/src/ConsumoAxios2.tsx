import {useState} from "react";
import axios, {Axios} from "axios";
import {useNavigate} from "react-router-dom";

interface Post{
    id:number,
    userId: number,
    title:string,
    body:string
}
function ConsumoAxios(){
    const [posts,setPosts] = useState<Post[]>([])
    const [post,setPost] = useState<Post>()
    const [loading,setLoading] = useState(false)
    const navigate = useNavigate()
    const handler = () =>{
        setLoading(true)
        axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts/")
            .then(response => {setPosts(response.data)})
            .catch(error => alert(error))
            .finally(()=>{setLoading(false)})
    }
    const handlerNavigate =() =>{
        event?.preventDefault()

        navigate("/detalle" ,{
            state:{post:post}
        })


    }
    return (
        <>
            <h2>Axios</h2>

            <button onClick={handler}>Consultar</button>
            {
                loading && <img src={"/d9f21515b1e38d83e94fdbce88f623b6.gif"} alt={"Cargando..."} />
            }
            <table style={{width:"100%" ,border:"1px solid black"}}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Body</th>
                </tr>
                </thead>
                <tbody>
                {
                    posts.map((post:Post) =>(
                        <tr key={post.id} >
                            <td >{post.id}</td>
                            <td>{post.title}</td>
                            <td>{post.body}</td>
                            <td><button onClick={handlerNavigate}></button></td>
                        </tr>
                    ))
                }
                </tbody>
            </table>
        </>
    )
}
export default ConsumoAxios