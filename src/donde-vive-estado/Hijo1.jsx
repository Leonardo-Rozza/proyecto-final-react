
const Hijo1 = ({setMensaje}) => {

  const handleClick = () => {
    setMensaje("Mensaje cambiado desde Hijo1")
  }
  return (
    <>
      <h2>Hijo1</h2>
      <button onClick={handleClick} className="cursor-pointer rounded-sm bg-violet-500 hover:bg-violet-700 px-4 py-2">Cambiar mensaje</button>

    </>
  )
}

export default Hijo1
