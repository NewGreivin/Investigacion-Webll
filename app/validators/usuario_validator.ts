import vine from '@vinejs/vine'

export const crearUsuarioValidator = vine.compile(
  vine.object({
    nombre: vine.string().trim().minLength(1),
  })
)