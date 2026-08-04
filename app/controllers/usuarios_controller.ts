// Importa el tipo HttpContext para acceder a los parametros y construir respuestas HTTP.
import type { HttpContext } from '@adonisjs/core/http'

import UsuarioService from '#services/usuario_service'
import { crearUsuarioValidator } from '#validators/usuario_validator'

// Agrupa los metodos que atienden las solicitudes relacionadas con usuarios.
export default class UsuariosController {
  private usuarioService = new UsuarioService()

  // Obtiene todos los usuarios almacenados en la base de datos.
  async getAll({ response }: HttpContext) {
    const usuarios = await this.usuarioService.obtenerTodos()

    return response.ok({
      mensaje: 'Usuarios obtenidos correctamente',
      datos: usuarios,
    })
  }

  // Obtiene un solo usuario utilizando el ID recibido en la URL.
  async getById({ params, response }: HttpContext) {
    const usuario = await this.usuarioService.obtenerPorId(params.id)

    if (!usuario) {
      return response.notFound({
        mensaje: 'Usuario no encontrado',
      })
    }

    return response.ok({
      mensaje: 'Usuario obtenido correctamente',
      datos: usuario,
    })
  }

  async createUser({ request, response }: HttpContext) {
    try {
      const data = await request.validateUsing(crearUsuarioValidator)

      const usuario = await this.usuarioService.crear(data)

      return response.created({
        message: 'Usuario creado correctamente',
        data: usuario,
      })
    } catch (error) {
      const mensajes = (error as any).messages.map((err: any) => {
        switch (err.rule) {
          case 'required':
            return {
              campo: err.field,
              mensaje: 'El nombre es obligatorio',
            }

          case 'minLength':
            return {
              campo: err.field,
              mensaje: 'El nombre no puede estar vacío',
            }

          default:
            return {
              campo: err.field,
              mensaje: err.message,
            }
        }
      })

      return response.badRequest({
        message: 'Error de validación',
        errors: mensajes,
      })
    }
  }
}
