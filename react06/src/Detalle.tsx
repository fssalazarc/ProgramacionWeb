import {useNavigate} from "react-router-dom";
import {useState} from "react";
interface Post{
    id:number,
    userId: number,
    title:string,
    body:string
}
function Detalle(){
    const navigate = useNavigate()
    const [post,setPost] = useState<Post>()


    const handlerRegresar=()=> {
        event?.preventDefault()
    }

    return (
        <>
            <h2>Detalle</h2>
            <button onClick={handlerRegresar} ></button>
            <div>
                <p><b>Id:</b>{post?.id}</p>
                <p><b>Title:</b>{post?.title}</p>
                <p><b>Body:</b>{post?.body}</p>
            </div>
        </>
    )
}
export default Detalle