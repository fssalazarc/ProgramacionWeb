import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
interface State{
    message: string,
    edad : number,
    otro: string

}
function Form1() {
    const [name, setName] = useState("");
    const [edad, setEdad] = useState(0);
    const navigate = useNavigate();

    // const [persona,setPersona] = useState<State>({message:"",edad:0,otro""})

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        navigate("/form2", {
            state: { message: name ,edad: edad}
        });
    };

    return (
        <>
            <h2>Form 1</h2>

            <form onSubmit={handleSubmit}>
                Nombre:
                <input
                    type="text"
                    value={name}
                    onChange={event => setName(event.target.value)}
                />
                <br/>
                Edad: <input type={"numbre"} value={edad} onChange={event => setEdad(parseInt( event.target.value))}/>
                <input type="submit" value="Enviar" />
            </form>
        </>
    );
}

export default Form1;
