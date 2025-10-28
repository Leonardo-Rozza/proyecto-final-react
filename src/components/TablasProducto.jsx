
import ItemProductos from "./ItemProductos";

const TablasProducto = ({productos, handleEliminarProducto, handleEditarProducto}) => {
  return (
      <>
      <h2 className="text-2xl font-semibold mb-2">Listado de productos</h2>
      <hr/>
      <table className="overflow-x-visible rounded-xl">
        <thead className="w-full text-sm text-left text-gray-700 border border-gray-300 rounded-lg shadow-md">
          <tr className="text-left border-b bg-gray-100 text-gray-900 uppercase text-xs">
            <th className="px-4 py-3 border-b">Nombre</th>
            <th className="px-4 py-3 border-b">Categoría</th>
            <th className="px-4 py-3 border-b">Precio</th>
            <th className="">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y-gray-300">
          {
            productos.map( producto => (
              <ItemProductos
                key={producto.id}
                producto={producto}
                handleEliminarProducto={handleEliminarProducto}
                handleEditarProducto={handleEditarProducto}
              />
            ))
          }
        </tbody>
      </table>
  </>
  )
}

export default TablasProducto
