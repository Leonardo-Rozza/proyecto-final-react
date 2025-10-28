import { useState } from "react";

const Formulario = ({handleAgregarProducto}) => {

  const formInicial = {
    nombre: "",
    categoria: "",
    precio: "",
  }

  const [form, setForm] = useState(formInicial);

  const hanldeSubmit = (e) => {
    e.preventDefault();
    handleAgregarProducto(form);
    setForm(formInicial);
  };

  const handleReset = (e) => {
    e.preventDefault();
    setForm(formInicial);
  };

  const handleChange = (e) => {
    const formularioActualizado = {
     ...form,
      [e.target.name]: e.target.value,
    };

    setForm(formularioActualizado);
  };

  return (
    <>
    <h2 className="text-2xl font-semibold mb-2">Formulario de carga y edición</h2>
    <form onSubmit={hanldeSubmit} className="border border-green-300 rounded-2xl w-full max-w-md px-6 py-4 mb-10">
      {/* Campo precio */}
      <div className="mb-4">
        <label htmlFor="lblnombre" className="block text-sm text-gray-700 mb-1 font-medium">Nombre</label>
        <input id="lblnombre" value={form.nombre} onChange={handleChange} name="nombre" placeholder="Escriba el nombre del producto: PC, Notebook" className="w-full px-3 py-4 rounded-md shadow-sm border border-gray-300 focus:outline-none focus:ring-2" type="text" />

        <label htmlFor="lblcategoria" className="block text-sm text-gray-700 mb-1 font-medium">Categoría</label>
        <input id="lblcategoria" value={form.categoria} onChange={handleChange} name="categoria" placeholder="Escriba el categoria del producto: PC, Notebook" className="w-full px-3 py-4 rounded-md shadow-sm border border-gray-300 focus:outline-none focus:ring-2" type="text" />

        <label htmlFor="lblprecio" className="block text-sm text-gray-700 mb-1 font-medium">Precio</label>
        <input id="lblprecio" value={form.precio} onChange={handleChange} name="precio" placeholder="Escriba el precio del producto: PC, Notebook" className="w-full px-3 py-4 rounded-md shadow-sm border border-gray-300 focus:outline-none focus:ring-2" type="number" />
      </div>
      <div className="flex gap-3 mb-6">
        <button type="submit" className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 cursor-pointer">Guardar</button>
        <button  onClick={handleReset} className="bg-red-500 px-3 py-2 rounded-lg hover:bg-green-600 cursor-pointer">Limpiar</button>
      </div>
    </form>
    </>
  )
}

export default Formulario
