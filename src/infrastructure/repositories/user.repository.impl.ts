import { UserEntity } from '../../domain'
import { UserDatasource } from '../../domain/datasources/user.datasource'
import { UserRepository } from '../../domain/repositories/user.repository'

export class UserRepositoryImpl implements UserRepository {
  constructor(private readonly userDatasource: UserDatasource) {}

  getUsers(): Promise<UserEntity[]> {
    return this.userDatasource.getUsers()
  }

  getUserById(id: string): Promise<UserEntity | null> {
    return this.userDatasource.getUserById(id)
  }
}
