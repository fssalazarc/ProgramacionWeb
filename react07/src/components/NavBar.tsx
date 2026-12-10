import {AppBar, Button, Toolbar, Typography} from "@mui/material";
import HomeIcon from '@mui/icons-material/Home';
import {Link} from 'react-router-dom'
function NavBar(){
    return (
        <>
           <AppBar position={"static"}>
               <Toolbar>
                   <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                       Mi Aplicacion
                   </Typography>
                   <Button color={"inherit"} component={Link} to={"/"} startIcon={<HomeIcon/>}>INICIO</Button>
                   <Button color={"inherit"} component={Link} to={"/posts"} >Post</Button>
                   <Button color={"inherit"} component={Link} to={"/todos"} >Todos</Button>
               </Toolbar>
           </AppBar>
        </>
    )
}
export default NavBar