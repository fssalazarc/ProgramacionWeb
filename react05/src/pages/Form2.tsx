import {useLocation, useNavigate} from "react-router-dom";

function Form2(){

    const navigate = useNavigate();
    const location = useLocation();
    const state  =location.state as {message:string ,edad:string} || null

    const handleRegresar = ()=> {
        navigate("/")
    }

    return (
        <>

            <h2>Form2</h2>
            {
                state && state.message ?
                    <p> Nombre recibido: <b>{state.message}</b></p>
                    :<p> No se recibio ningun nombre</p>
            }
            {
                state && state.edad
                ? <p> Edad Recibida: <b>{state.edad}</b></p>
                    :<p> Edad no se recibio ninguna</p>
            }
            <button type={"button"} onClick={handleRegresar}>regresar</button>
        </>
    )
}
export default Form2