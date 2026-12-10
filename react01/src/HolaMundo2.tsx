export interface Hello2props {
    name:String,
    age?: number
}

function HolaMundo2(props:Hello2props) {
    return (
        <>
            <h2>Hola Mundo 2 {props.name}</h2>
            {props.age && <h2>Edad: {props.age}</h2>}
        </>
    )
}
export default HolaMundo2