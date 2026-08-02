/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'

// El prefijo #controllers es un alias definido en package.json que representa app/controllers.
// AdonisJS recomienda este alias porque evita rutas relativas largas como ../app/controllers/...
// import() realiza una carga diferida: el controlador se carga solamente cuando la ruta lo necesita.
// No se escriben punto y coma porque el proyecto usa la configuración oficial de Prettier de AdonisJS.
const SaludoController = () => import('#controllers/saludo_controller')

router.get('/', () => {
  return { hello: 'world' }
})

router
  // Crea un grupo para colocar varias rutas bajo un mismo prefijo principal.
  .group(() => {
    // Registra una ruta GET y conecta la URL /saludo con el método mostrar del controlador.
    router.get('saludo', [SaludoController, 'mostrar'])

    router
      .group(() => {
        router.post('signup', [controllers.NewAccount, 'store'])
        router.post('login', [controllers.AccessTokens, 'store'])
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.get('profile', [controllers.Profile, 'show'])
        router.post('logout', [controllers.AccessTokens, 'destroy'])
      })
      .prefix('account')
      .as('profile')
      .use(middleware.auth())
  })
  .prefix('/api/v1')
