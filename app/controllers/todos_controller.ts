import type { HttpContext } from '@adonisjs/core/http'
import { addTodo, listTodos, setDone } from '#services/todos'

export default class TodosController {
  index() {
    return listTodos()
  }

  store({ request, response }: HttpContext) {
    const text: unknown = request.input('text')
    if (typeof text !== 'string' || !text.trim() || text.length > 200) {
      return response.badRequest({ error: 'text must be 1 to 200 characters' })
    }
    return response.created(addTodo(text.trim()))
  }

  update({ request, response }: HttpContext) {
    const { id, done }: Record<string, unknown> = request.only(['id', 'done'])
    if (typeof id !== 'number' || typeof done !== 'boolean') {
      return response.badRequest({ error: 'id must be a number and done must be true or false' })
    }
    return setDone(id, done) ?? response.notFound({ error: 'no such todo' })
  }
}
