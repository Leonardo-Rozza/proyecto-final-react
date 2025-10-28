import { useRoutes } from "react-router"
import Contactos from "../pages/Contactos"
import Inicio from "../pages/Inicio"
import NoEncontrado from "../pages/NoEncontrado"
import Nosotros from "../pages/Nosotros"
import Productos from "../pages/Productos"

const Rutas = () => {
   const componentesRutas =  useRoutes( [
    {
        path: '/',
        element: <Inicio/>
    },
    {
        path: '/nosotros',
        element: <Nosotros/>
    },
    {
        path: '/productos',
        element: <Productos/>
    },
    {
        path: '/contacto',
        element: <Contactos/>
    },
    {
        path: '*',
        element: <NoEncontrado/>
    }
   ])
  return componentesRutas
}

export default Rutas
