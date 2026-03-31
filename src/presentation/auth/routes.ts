import { Router } from 'express'
import { AuthController } from './controller'
import {
  AuthRepositoryImpl,
  MongoAuthDatasourceImpl,
} from '../../infrastructure'

export class AuthRouter {
  static get routes(): Router {
    const router = Router()

    const datasource = new MongoAuthDatasourceImpl()
    const authRepository = new AuthRepositoryImpl(datasource)
    const controller = new AuthController(authRepository)

    router.post('/register', controller.register)
    router.post('/login', controller.login)

    return router
  }
}
