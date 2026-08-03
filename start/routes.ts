import router from '@adonisjs/core/services/router'

router.get('/', async () => {
  return { status: 'Online', message: 'API limpia y funcionando' }
})