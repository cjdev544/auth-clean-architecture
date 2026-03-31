import { UserModel } from '../../../data/mongodb'
import { CustomError, UserEntity } from '../../../domain'
import { UserDatasource } from '../../../domain/datasources/user.datasource'
import { UserMapper } from '../../mappers/user-mapper'

export class MongoUserDatasourceImpl implements UserDatasource {
  async getUsers(): Promise<UserEntity[]> {
    try {
      const users = await UserModel.find()
      if (users.length === 0) return []

      const usersMap = users.map((user) =>
        UserMapper.userEntityFromObject(user),
      )
      return usersMap
    } catch (error) {
      if (error instanceof CustomError) throw error
      throw CustomError.internalServer()
    }
  }

  async getUserById(id: string): Promise<UserEntity | null> {
    try {
      const user = await UserModel.findById(id)
      if (!user) return null

      return UserMapper.userEntityFromObject(user)
    } catch (error) {
      if (error instanceof CustomError) throw error
      throw CustomError.internalServer()
    }
  }
}
