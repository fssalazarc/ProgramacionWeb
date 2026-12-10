import {type ChangeEvent, useEffect, useState} from "react";

function  Contador(){
    const [contador,setContador] = useState(0);
    const [name,setName]  = useState("si");
    // Hooks
    useEffect(()=>{
        console.log("Componente montado");

    })
    useEffect(()=>{
        console.log(`Contador Actualizado: ${contador} ` );

    },[contador])

    useEffect(()=>{
        console.log(`Name Actualizado: ${name}` );

    },[name])
    // Evenetos
    const handleUp = ()=> {
    setContador(contador+1)
    }


    const handleDown = ()=> {
        setContador(contador-1)
    }

    const handleChange = (event : ChangeEvent<HTMLInputElement>)=> {
        setName(event.target.value)
    }


    return (
        <>
            <div>
                Valor {contador}
            </div>
            <br/>
            <button onClick={handleUp}>+1</button>
            <button onClick={handleDown}>-1</button>
            <div>
                Nombre:
                <input type="text" value={name} onChange={handleChange}/>
                <br/>
                <input type="text" value={name} onChange={event => setName(event.target.value)}/>
                <br/>
                <span>
                    {name}
                </span>
            </div>
        </>
    )
}
export default Contador;