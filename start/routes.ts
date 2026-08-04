import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

// Importa el controlador de forma diferida cuando alguna ruta de usuarios lo necesita.
const UsuariosController = () => import('#controllers/usuarios_controller')

router.get('/', async () => {
  return { status: 'Online', message: 'API limpia y funcionando' }
})

// Atiende GET /usuarios y ejecuta el metodo que consulta todos los registros.
router.get('/usuarios', [UsuariosController, 'getAll'])

// Atiende GET /usuarios/:id; :id representa el identificador recibido en la URL.
router.get('/usuarios/:id', [UsuariosController, 'getById'])

router.post('/usuarios', [UsuariosController, 'createUser']).use(middleware.auth())
