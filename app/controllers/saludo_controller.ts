// Importa el tipo HttpContext desde el paquete de AdonisJS.
// El símbolo @ pertenece al nombre del paquete; no es un alias interno como #controllers.
// No se agregan punto y coma porque la configuración de Prettier del proyecto los elimina.
import type { HttpContext } from '@adonisjs/core/http'

// Exporta el controlador para que AdonisJS pueda utilizarlo desde el archivo de rutas.
export default class SaludoController {
  // Declara el método que se ejecutará cuando llegue una petición GET a la ruta de saludo.
  async mostrar({ response }: HttpContext) {
    // Retorna una respuesta HTTP 200 y convierte automáticamente el objeto a formato JSON.
    return response.ok({ mensaje: '¡Hola! La ruta GET funciona correctamente.' })
  }
}
