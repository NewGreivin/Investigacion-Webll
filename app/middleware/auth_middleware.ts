import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class AuthMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    console.log(`Petición ${ctx.request.method()} ${ctx.request.url()}`)

    await next()
  }
}
