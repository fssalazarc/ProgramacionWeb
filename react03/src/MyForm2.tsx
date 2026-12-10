import {useState} from "react";

function MyForm2(){
    const [validado,setValidado] = useState(1)
    const handleAction =(formaData:FormData) => {
        const nombre = formaData.get("nombre")
        var edad = formaData.get("edad")
        var checkbox = formaData.get("check1")
        alert(`nombre ${nombre} , edad ${edad}, check ${checkbox}`)
    }
    return (
        <>
        <h2>
            MyForm2
        </h2>
            <form action={handleAction}>
                <table border={1}>
                    <tbody>
                    <tr>
                        <td>
                            Nombre
                        </td>
                        <td>
                            <input type={"text"} name={"nombre"}/>
                        </td>

                    </tr>
                    </tbody>
                    <tbody>
                    <tr>
                        <td> Edad</td>
                        <td>
                            <input type={"number"} name={"edad"}/>
                        </td>
                    </tr>
                    </tbody>
                    <tbody>
                    <tr>
                        <td> Checkbox</td>
                        <td>
                            <input type={"checkbox"} name={"check1"} value={1} onChange={event => setValidado(event.target.checked?1:0)}/>
                        </td>
                    </tr>
                    </tbody>
                </table>
                <div>

                </div>
                <input type={"submit"} value={"enviar"}/>
            </form>
        </>

    )
}
export default MyForm2