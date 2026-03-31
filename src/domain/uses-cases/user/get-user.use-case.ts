import { UserEntity } from '../../entities/user.entity'
import { UserRepository } from '../../repositories/user.repository'

interface GetUserUseCase {
  execute(id: string): Promise<UserEntity | null>
}

export class GetUser implements GetUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  execute(id: string): Promise<UserEntity | null> {
    return this.userRepository.getUserById(id)
  }
}
