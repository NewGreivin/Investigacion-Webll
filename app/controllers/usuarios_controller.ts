// Importa el tipo HttpContext para acceder a los parametros y construir respuestas HTTP.
import type { HttpContext } from '@adonisjs/core/http'

import UsuarioService from '#services/usuario_service'
import Usuario from '#models/usuario'

// Agrupa los metodos que atienden las solicitudes relacionadas con usuarios.
export default class UsuariosController {
  private usuarioService = new UsuarioService()

  // Obtiene todos los usuarios almacenados en la base de datos.
  async getAll({ response }: HttpContext) {
    // Ejecuta una consulta SELECT sobre la tabla usuarios mediante el modelo.
    const usuarios = await Usuario.all()

    // Retorna un codigo 200 y los registros encontrados en formato JSON.
    return response.ok({
      mensaje: 'Usuarios obtenidos correctamente',
      datos: usuarios,
    })
  }

  // Obtiene un solo usuario utilizando el ID recibido en la URL.
  async getById({ params, response }: HttpContext) {
    // Busca en la tabla usuarios el registro cuya llave primaria coincide con el ID.
    const usuario = await Usuario.find(params.id)

    // Comprueba si la consulta no encontro ningun usuario con ese ID.
    if (!usuario) {
      // Retorna un codigo 404 y un mensaje JSON cuando el usuario no existe.
      return response.notFound({
        mensaje: 'Usuario no encontrado',
      })
    }

    // Retorna un codigo 200 y el usuario encontrado en formato JSON.
    return response.ok({
      mensaje: 'Usuario obtenido correctamente',
      datos: usuario,
    })
  }

  async createUser({ request, response }: HttpContext) {
    const data = request.only(['nombre'])

    const usuario = await this.usuarioService.crear(data)

    return response.created({
      message: 'Usuario creado correctamente',
      data: usuario,
    })
  }
}
