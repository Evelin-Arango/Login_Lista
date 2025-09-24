export default function Modal({ usuario, onClose }) {
  if (!usuario) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl"
        >
          &times;
        </button>
        <img src={usuario.foto} alt={usuario.nombre} className="w-24 h-24 mx-auto rounded-full mb-4" />
        <h2 className="text-xl font-bold text-center">{usuario.nombre} {usuario.apellidos}</h2>
        <p className="text-center text-gray-600 mb-1">{usuario.perfil}</p>
        <p className="text-center text-sm text-gray-500">{usuario.intereses}</p>
        <p className="text-center text-blue-600 mt-2">{usuario.correo}</p>
      </div>
    </div>
  )
}
