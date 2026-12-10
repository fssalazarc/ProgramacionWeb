import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Box from "@mui/material/Box";
import { Button, CardActions, CardContent, TextField, Typography } from "@mui/material";
import type { Todo } from "../model/Todo.ts";

function TodoDetail() {
    const [todos, setTodos] = useState<Todo>(null);
    const { id } = useParams<{ id: string }>();
    const url = "https://jsonplaceholder.typicode.com/todos";

    useEffect(() => {
        axios
            .get<Todo>(`${url}/${id}`)
            .then((res) => setTodos(res.data))
            .catch((ex) => alert(ex));
    }, [id]);

    const handleUpdate = () => {
        axios
            .put<Todo>(`${url}/${id}`, todos)
            .then((res) => {
                alert(res.status)
                alert(JSON.stringify(res.data, null, 2))
                setTodos(res.data)}
            )
            .catch((ex) => alert(ex));
    };

    return (
        <Box sx={{ mt: 4, mx: "auto", maxWidth: 700 }}>
            <CardContent>
                <Typography variant="h6">Editar Todo</Typography>
                <Typography variant="h2">Id: {todos.id}</Typography>
                <TextField
                    label="Titulo"
                    variant="outlined"
                    value={todos.title}
                    fullWidth
                    onChange={(e) => setTodos({ ...todos, title: e.target.value })}
                />
                <TextField
                    label="Completed"
                    variant="outlined"
                    value={todos.body}
                    fullWidth
                    onChange={(e) => setTodos({ ...todos, body: e.target.value })}
                />
                <CardActions>
                    <Button
                        onClick={handleUpdate}
                        variant="contained"
                        color="primary"
                        size="small"
                    >
                        Guardar
                    </Button>
                </CardActions>
            </CardContent>
        </Box>
    );
}

export default TodoDetail;