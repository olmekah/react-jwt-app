import { Link, Route, Routes } from "react-router-dom"

import { Menu } from "./Menu"
import { Login } from "../Login"

const cursoReact = {
    id: 3,
    nombre: "Angular",
    categoria: "Web",
    duracion: 30,
    descripcion: "Aprende arrrow functions, promises, call back functions, const, let , ajax",
    imagen: "https://www.dcinternet.com.mx/images/Curso-Angular.png",
}

export const Rutas = () => {

    return (
        <>
            <Routes>
                <Route path="/" element={<Menu />} >
                   
                    {/* <Route path="/loginlogin" element={<Login />} /> */}

               </Route>

            </Routes>



        </>
    )
}