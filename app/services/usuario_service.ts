import Usuario from '#models/usuario'

export default class UsuarioService {
  async obtenerTodos() {
    return await Usuario.all()
  }

  async obtenerPorId(id: string | number) {
    return await Usuario.find(id)
  }

  async crear(data: { nombre: string }) {
    return await Usuario.create(data)
  }
}
