import { Request, Response } from 'express'

import {
  AuthRepository,
  LoginUser,
  LoginUserDto,
  RegisterUser,
  RegisterUserDto,
} from '../../domain'
import { HandleError } from '../errors/handle-error'

export class AuthController {
  constructor(private readonly authRepository: AuthRepository) {}

  register = (req: Request, res: Response) => {
    const [error, registerUserDto] = RegisterUserDto.create(req.body)
    if (error) return res.status(400).json(error)

    new RegisterUser(this.authRepository)
      .execute(registerUserDto!)
      .then((data) => res.status(200).json(data))
      .catch((error) => HandleError.handle(error, res))
  }

  login = (req: Request, res: Response) => {
    const [error, loginUserDto] = LoginUserDto.login(req.body)
    if (error) return res.status(400).json(error)

    new LoginUser(this.authRepository)
      .execute(loginUserDto!)
      .then((data) => res.status(200).json(data))
      .catch((error) => HandleError.handle(error, res))
  }
}
