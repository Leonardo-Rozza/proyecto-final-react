import handleNotificacion from "../utils/HandleNotificacion";

const ItemProductos = ({producto, handleEditarProducto, handleEliminarProducto}) => {

  const handleBorrar = (id) => {
    handleNotificacion(() => handleEliminarProducto(id));

  }

  const handleEditar = () => {
    handleEditarProducto(producto);
  }



  return (
    <tr className="hover:bg-gray-50 ">
            <td className="px-4 py-3">{producto.nombre}</td>
            <td className="px-4 py-3">{producto.categoria}</td>
            <td className="px-4 py-3">${producto.precio}</td>
            <td className="px-4 py-3 flex gap-2 ">
              <button className="bg-blue-500 text-white py-1 px-3 rounded hover:bg-blue-600 text-sm">Ver</button>
              <button onClick={handleEditar} className="bg-yellow-500 text-white py-1 px-3 rounded hover:bg-yellow-600 text-sm">Editar</button>
              <button onClick={() => handleBorrar(producto.id)} className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600 text-sm">Borrar</button>
            </td>
    </tr>
  )
}

export default ItemProductos
