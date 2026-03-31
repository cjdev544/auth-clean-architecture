import { Request, Response } from 'express'
import { UserRepository } from '../../domain'
import { HandleError } from '../errors/handle-error'

export class UserController {
  constructor(private readonly userRepository: UserRepository) {}

  getUsers = (req: Request, res: Response) => {
    this.userRepository
      .getUsers()
      .then((users) =>
        res.status(200).json({
          users,
          payload: req.body.payload,
        }),
      )
      .catch((error) => HandleError.handle(error, res))
  }

  getUserById = (req: Request, res: Response) => {
    this.userRepository
      .getUserById(req.body.userId)
      .then((user) => res.status(200).json(user))
      .catch((error) => HandleError.handle(error, res))
  }
}
