import { LoginUserDto } from '../../dtos/auth/login-user.dto'
import { UserEntity } from '../../entities/user.entity'
import { AuthRepository } from '../../repositories/auth.repository'
import { JwtAdapter, type ExpiresIn } from '../../../config'
import { CustomError } from '../../errors/custom.error'

type SingToken = (
  payload: Record<string, unknown>,
  duration?: ExpiresIn,
) => Promise<string | null>

interface UserToken {
  token: string
  user: {
    id: string
    name: string
    email: string
  }
}

interface LoginUserUseCase {
  execute(loginUserDto: LoginUserDto): Promise<UserToken>
}

export class LoginUser implements LoginUserUseCase {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly singToken: SingToken = JwtAdapter.generationToken,
  ) {}

  async execute(loginUserDto: LoginUserDto): Promise<UserToken> {
    const user = await this.authRepository.login(loginUserDto)

    const token = await this.singToken({ id: user.id })
    if (!token) throw CustomError.internalServer()

    return {
      token,
      user: { id: user.id, name: user.name, email: user.email },
    }
  }
}
