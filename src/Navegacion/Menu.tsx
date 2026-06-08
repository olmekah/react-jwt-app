
import estilos from './Menu.module.css'
import "react-toastify/ReactToastify.css"
import { Link, Outlet } from "react-router-dom"

/* type Props={
   children: ReactNode
}
export const Menu = ({children}: Props)=>{ */
export const Menu = () => {

    return (
        <>

            <nav className={estilos.navmenu}>
                <ul className={estilos.navmenuul}>
                    <li >
                        <Link to="/curso"> Curso  </Link>
                    </li>
                    <li >
                        <Link to="/lista"> Lista  </Link>
                    </li>
                    <li >
                        <Link to="/lista-real"> ListaReal </Link>
                    </li>
                       <li >
                        <Link to="/curso-suspenso"> CursoSuspenso </Link>
                    </li>
                    <li >
                        <Link to="/lista-suspenso"> ListaSuspenso </Link>
                    </li>
                      <li >
                        <Link to="/loginlogin"> Login </Link>
                    </li>
                    <li>
                        <Link to="/AppAccountList">cuentas</Link>
                    </li>
                        <li >
                        <Link to="/lazyApp"> Lazy app </Link>
                    </li>
                              <li >
                        <Link to="/profile"> Profile </Link>
                    </li>
                                    <li >
                        <Link to="/RegistraCurso"> Registro </Link>
                    </li>
                </ul>
            </nav>


            <main>
                <Outlet />
            </main>
{/*             <PiePagina empresa='DCInternet' />
 */}        </>
    )
}