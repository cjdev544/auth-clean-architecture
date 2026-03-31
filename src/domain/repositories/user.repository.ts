import { UserEntity } from '../entities/user.entity'

export abstract class UserRepository {
  abstract getUsers(): Promise<UserEntity[]>
  abstract getUserById(id: string): Promise<UserEntity | null>
}
