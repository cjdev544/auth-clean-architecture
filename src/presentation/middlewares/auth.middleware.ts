import { NextFunction, Request, Response } from 'express'
import { JwtAdapter } from '../../config'

type Payload = { id: string }

export class AuthMiddleware {
  static async validateToken(req: Request, res: Response, next: NextFunction) {
    const authorization = req.header('Authorization')
    if (!authorization)
      return res.status(401).json({ error: 'No token provided' })
    if (!authorization.startsWith('Bearer '))
      return res.status(401).json({ error: 'Invalid Bearer token' })

    const token = authorization.split(' ').at(1)
    if (!token) return res.status(401).json({ error: 'No token provided' })

    try {
      const payload = await JwtAdapter.validateToken<Payload>(token)
      if (!payload) return res.status(401).json({ error: 'Invalid token' })

      req.body.userId = payload.id

      next()
    } catch (error) {
      console.error('Error auth middleware')
      res.status(500).json({ error: 'Internal server error' })
    }
  }
}
