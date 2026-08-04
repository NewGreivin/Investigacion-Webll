import Usuario from '#models/usuario'

export default class UsuarioService {
  async crear(data: { nombre: string }) {
    return await Usuario.create(data)
  }
}
