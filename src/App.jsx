import { BrowserRouter } from "react-router"
import Navbar from "./components/Navbar"
import Rutas from "./routes/Rutas"

const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>
    <main className="container mx-auto mt-7">
      <Rutas/>
    </main>
    </BrowserRouter>
  )
}

export default App
