import { RegisterUserDto } from '../../dtos/auth/register-user.dto'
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

interface RegisterUserUseCase {
  execute(registerUserDto: RegisterUserDto): Promise<UserToken>
}

export class RegisterUser implements RegisterUserUseCase {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly singToken: SingToken = JwtAdapter.generationToken,
  ) {}

  async execute(registerUseDto: RegisterUserDto): Promise<UserToken> {
    const user = await this.authRepository.register(registerUseDto)

    const token = await this.singToken({ id: user.id })
    if (!token) throw CustomError.internalServer()

    return {
      token,
      user: { id: user.id, name: user.name, email: user.email },
    }
  }
}
