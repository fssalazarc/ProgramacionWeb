import { useEffect, useState } from "react";
import type { Post } from "../model/Post.ts";
import axios from "axios";

import {
    Container,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Button,
    CircularProgress
} from "@mui/material";

import { Link } from "react-router-dom";

function Posts() {

    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        setLoading(true);
        axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts/")
            .then(response => {setPosts(response.data);})
            .catch(error => alert(error))
            .finally(() => {
                setLoading(false);
            });

    }, []);

    return (
        <Container sx={{ mt: 4 }}>
                <Table sx={{ mt: 2 }}>
                    <TableHead>
                        {loading && <CircularProgress/>}
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>User ID</TableCell>
                            <TableCell>Title</TableCell>
                            <TableCell>Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            posts.map((post) => (
                                <TableRow key={post.id}>
                                    <TableCell>{post.id}</TableCell>
                                    <TableCell>{post.userId}</TableCell>
                                    <TableCell>{post.title}</TableCell>
                                    <TableCell>
                                        <Button
                                            color="secondary"
                                            variant="outlined"
                                            component={Link}
                                            to={`/posts/${post.id}`}
                                        >
                                            Editar
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        }
                    </TableBody>

                </Table>


        </Container>
    );
}

export default Posts;
