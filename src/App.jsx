import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'
import SearchInput from './components/Searchinput'
import Modal from './components/Modal'



export default function App() {
  const [usuarios, setUsuarios] = useState([])
  const [filtrados, setFiltrados] = useState([])
  const [loading, setLoading] = useState(false)
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null)

  const obtenerUsuarios = async () => {
    setLoading(true)
    try {
      const response = await axios.get('http://localhost:4000/usuarios')
      setUsuarios(response.data)
      setFiltrados(response.data)
    } catch (error) {
      console.error('Error al obtener usuarios:', error)
    } finally {
      setTimeout(() => setLoading(false), 800) // Simula una pequeña carga
    }
  }

  useEffect(() => {
    obtenerUsuarios()
  }, [])

  const filtrarUsuarios = useCallback((query) => {
    setLoading(true)
    const q = query.trim().toLowerCase()

    setTimeout(() => {
      const resultados = usuarios.filter(usuario =>
        [usuario.nombre, usuario.perfil, usuario.intereses, usuario.email].some(campo =>
          String(campo).toLowerCase().includes(q)
        )
      )
      setFiltrados(resultados)
      setLoading(false)
    }, 500)
  }, [usuarios])

  return (
    <div className='min-h-screen bg-gray-100 p-4'>
      <h1 className='text-3xl font-bold text-center mb-4'>BUSCADOR DE USUARIOS</h1>

      <SearchInput onSearch={filtrarUsuarios} />

      {loading ? (
        <div className="text-center mt-10 text-blue-600 font-semibold animate-pulse">
          Cargando usuarios...
        </div>
      ) : (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mt-6'>
          {filtrados.map(usuario => (
            <Card key={usuario.id} usuario={usuario} onClick={setUsuarioSeleccionado} />
          ))}
        </div>
      )}

      {/* Modal */}
      {usuarioSeleccionado && (
        <Modal
          usuario={usuarioSeleccionado}
          onClose={() => setUsuarioSeleccionado(null)}
        />
      )}
    </div>
  )
}
