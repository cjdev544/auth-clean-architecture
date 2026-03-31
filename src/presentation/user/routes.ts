import { Router } from 'express'

import { UserController } from './controller'
import {
  MongoUserDatasourceImpl,
  UserRepositoryImpl,
} from '../../infrastructure'
import { AuthMiddleware } from '../middlewares/auth.middleware'

export class UserRoutes {
  static get routes(): Router {
    const router = Router()

    const datasource = new MongoUserDatasourceImpl()
    const repository = new UserRepositoryImpl(datasource)
    const controller = new UserController(repository)

    router.get('/users', [AuthMiddleware.validateToken], controller.getUsers)
    router.get('/user', [AuthMiddleware.validateToken], controller.getUserById)

    return router
  }
}
