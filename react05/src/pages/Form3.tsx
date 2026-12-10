import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
interface State{
    message: string,
    edad : number,
}
function Form3() {
    // const [name, setName] = useState("");
    // const [edad, setEdad] = useState(0);
    const navigate = useNavigate();

    const [persona,setPersona] = useState<State>({message:"",edad:0})

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        navigate("/form2", {
            state: { message: persona.message ,edad: persona.edad}
        });
    };

    return (
        <>
            <h2>Form 3</h2>

            <form onSubmit={handleSubmit}>
                Nombre:
                <input
                    type="text"
                    value={persona.message}
                    onChange={event => setPersona({...persona , message: event.target.value})}
                />
                <br/>
                {/*Edad: <input type={"numbre"} value={edad} onChange={event => setEdad(event.target.value)}/>*/}
                Edad: <input type={"numbre"} value={persona.edad} onChange={event => setPersona({...persona, edad: parseInt(event.target.value)})}/>
                <input type="submit" value="Enviar" />
            </form>
        </>
    );
}

export default Form3;
