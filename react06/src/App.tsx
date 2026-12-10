import { Routes, Route } from "react-router-dom";
import ConsumoFetch from "./ConsumoFetch.tsx";
import Detalle from "./Detalle.tsx";
import ConsumoAxios from "./ConsumoAxios2.tsx";

function App() {

    return (
        <>
            <Routes>
                <Route path={"/"} element={<ConsumoAxios/>} />
                <Route path={"/detalle/:id"} element={<Detalle/>} />
            </Routes>
        </>
    )
}

export default App;
