import {useEffect, useState} from "react";
import type {Post} from "../model/Post.ts";
import {useParams} from "react-router-dom";
import axios from "axios";
import Box from "@mui/material/Box";
import {Button, CardActions, CardContent, TextField, Typography} from "@mui/material";

function PostDetail() {
        const [post,setPost] = useState<Post>({id:0,userId:0,title:"",body:""})
        const {id} =useParams<{id:string}>()
        var url = `https://jsonplaceholder.typicode.com/posts`

    useEffect(()=>{
        axios.get<Post>(`${url}/${id}`)
           .then((response)=>{
           setPost((response.data))
       }).catch((error)=>alert(error))
    },[])

    const handleUpdate =()=> {
            axios.put<Post>(`${url}`,post)
                .then((res)=>setPost(res.data))
                .catch((ex)=> alert(ex))
    }

    return (
        <>
            <Box sx={{mt:4 ,mx:"auto",maxWidth:700}}>
                <CardContent>
                    <Typography variant="h6">
                               Editar Post
                    </Typography>
                    <Typography variant="h2">
                               Id: {post.id}
                    </Typography>
                    <TextField
                        label="Titulo"
                        variant={"outlined"}
                        value={post.title}
                        fullWidth
                        onChange={(e)=>
                            setPost({...post,title: e.target.value})}
                        />
                    <TextField
                        label="Body"
                        variant={"outlined"}
                        multiline
                        value={post.body}
                        onChange={(e)=>
                            setPost({...post,body: e.target.value})}
                        />
                    <CardActions>
                        <Button
                            onClick={handleUpdate}
                            variant={"contained"}
                            color={"primary"}
                            size={"small"}
                        >
                            Guardar
                        </Button>
                    </CardActions>
                </CardContent>
            </Box>
        </>
    )
}
export default PostDetail