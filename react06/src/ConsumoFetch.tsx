import { useState} from "react";

interface Post{
    id:number,
    userId: number,
    title:string,
    body:string
}

function ConsumoFetch(){

    const [postId,setPostId] = useState(1);
    const [post,setPost] = useState<Post|null>(null)

    const handleClick= ()=> {
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}` ,
            {method: "GET",
            headers: {
                "Content-Type": "application/json"
            }}
        ).then((response) =>response.json() )
            .then((data) => setPost((data)))
            .catch((error)=> alert(error))
    }

    return (
     <>
        <h2>Consumo fetch</h2>
         id: <input type={"text"} value={postId} onChange={event => setPostId(parseInt( event.target.value))} />
         <button onClick={handleClick}>Cargar EStado</button>
         <br/>
         {
             <div>
                 <p><b>Id:</b>{post?.id}</p>
                 <p><b>Title:</b>{post?.title}</p>
                 <p><b>Body:</b>{post?.body}</p>
             </div>
         }
     </>
 )
}
export default ConsumoFetch