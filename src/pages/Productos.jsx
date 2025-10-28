import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Formulario from '../components/Formulario';
import TablasProducto from '../components/TablasProducto';
import db from "../constants/productos.js";

const Productos = () => {
  const [productos, setProductos] = useState(db);

  const handleAgregarProducto = (nuevoProducto) => {
    const productoConId = { ...nuevoProducto, id: uuidv4() };

    setProductos([...productos, productoConId]);
  };

 // const handleEditarProducto = (productoEditado) => {};

   const handleEliminarProducto = (id) => {
    const productosActualizados = productos.filter(producto => producto.id !== id);
    setProductos(productosActualizados);
   };



  return (
    <>
    <Formulario handleAgregarProducto={handleAgregarProducto}/>
    <TablasProducto productos={productos}
                    handleEliminarProducto={handleEliminarProducto}
                   // handleEditarProducto={handleEditarProducto}
                    />
    </>
  )
}

export default Productos
