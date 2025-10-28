import Swal from "sweetalert2";

 const handleNotificacion = (callback) => {
    Swal.fire({
  title: "Desea borrar el producto?",
  text: "Cuidado - esta acción no se puede deshacer",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Si , borrar!",
    }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
      title: "Borrado!",
      text: "El producto ha sido borrado.",
      icon: "success"
    });
}});
 };

export default handleNotificacion;
