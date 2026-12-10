import {useEffect, useState} from "react";
import type {Todo} from "../model/Todo.ts";
import axios from "axios";
import {Container, Typography,CircularProgress, Button } from "@mui/material";
import {DataGrid} from "@mui/x-data-grid";
import { Link } from "react-router-dom";
function Todos () {
    const [loading,setLoading] = useState(false)
    const [todo,setTodo] = useState<Todo[]>([])
    const paginationModel = {page:0,pageSize:10}
    const columnas = [ {field: "id",headerName:"Id" ,width:90 },
                                                    {field: "title",headerName:"Title" ,width:90 },
                                                        {field: "completed",headerName:"Completed" ,width:120 },
                                                        {field: "acciones",headerName:"Acciones" ,width:120 ,
                                                            renderCell: (param)=>( <Button color={"primary"} component={Link} to={`/todos/${param.row.id}`}>Editar</Button>)
                                                                }
    ]

    useEffect(() => {
        setLoading(true)
        axios.get<Todo[]>("https://jsonplaceholder.typicode.com/todos")
            .then((res)=>setTodo(res.data))
            .catch((ex)=>alert(ex))
            .finally(()=>setLoading(false))
    }, []);

    return (
        <>
            <Container sx={{mt:4}} >
                <Typography variant="h6" >
                    Lista de Todos
                </Typography>
                {loading && <CircularProgress/>}
                <DataGrid
                    rows={todo}
                    columns={columnas}
                    initialState={{pagination:{paginationModel}}}
                    pageSizeOptions={[5,10,15,20]}

                />
            </Container>
        </>
    )
}
export  default Todos