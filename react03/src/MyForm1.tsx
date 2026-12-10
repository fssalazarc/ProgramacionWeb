import {type ChangeEvent, type FormEvent, useState} from "react";

function MyForm1() {

    const [name ,setName] = useState("")
    // const [validado,setValidado] = useState(1)



    const handleChange=(event: ChangeEvent<HTMLInputElement>)=> {
        setName(event.target.value)
    }

    const handleSumbit =(event: FormEvent<HTMLFormElement>)=> {
        alert(`Formulario Enviado ${name}`)
        event?.preventDefault()
    }
    return(
        <>
        <h2>My Form1</h2>

            <form onSubmit={handleSumbit}  >
                <div>
                    Nombre: <input type={"text"} name={"nombre"} value={name} onChange={handleChange}/>
                    <br/>
                    Seleccionado: <input type={"checkbox"} name={"check1"} value={1} />

                </div>
                <input type="submit" value={"Enviar Formulario"}/>
                <input type="submit" value={"Enviar Formulario2"}/>
                <input type="button" value={"Enviar boton normal" } onClick={()=> alert("boton normal")}/>

            </form>


        </>
    )
}
export default MyForm1

