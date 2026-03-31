import { Router } from 'express'
import { AuthRouter } from './auth/routes'
import { UserRoutes } from './user/routes'

export class AppRoutes {
  static get routes(): Router {
    const router = Router()
    router.use('/api/auth', AuthRouter.routes)
    router.use('/api', UserRoutes.routes)

    return router
  }
}
