import app from '@adonisjs/core/services/app'
import router from '@adonisjs/core/services/router'

const TodosController = () => import('#controllers/todos_controller')

router.get('/', ({ response }) => response.download(app.makePath('resources/home.html')))

router
  .group(() => {
    router.get('/', [TodosController, 'index'])
    router.post('/', [TodosController, 'store'])
    router.patch('/', [TodosController, 'update'])
  })
  .prefix('/api/todos')
