import { BcryptjsAdapter } from '../../../config'
import { UserModel } from '../../../data/mongodb'
import {
  AuthDatasource,
  CustomError,
  LoginUserDto,
  RegisterUserDto,
  UserEntity,
} from '../../../domain'
import { UserMapper } from '../../mappers/user-mapper'

export class MongoAuthDatasourceImpl implements AuthDatasource {
  private async emailExist(email: string): Promise<boolean> {
    const exist = await UserModel.exists({ email })
    return exist !== null
  }

  async register(registerUserDto: RegisterUserDto): Promise<UserEntity> {
    const { name, email, password } = registerUserDto

    try {
      const emailExist = await this.emailExist(registerUserDto.email)
      if (emailExist) throw CustomError.unauthorized('Invalid credentials')

      const newUser = await UserModel.create({
        name,
        email,
        password: BcryptjsAdapter.hash(password),
      })

      await newUser.save()

      return UserMapper.userEntityFromObject(newUser)
    } catch (error) {
      if (error instanceof CustomError) throw error

      throw CustomError.internalServer()
    }
  }

  async login(loginUserDto: LoginUserDto): Promise<UserEntity> {
    const { email, password } = loginUserDto

    try {
      const checkEmail = await this.emailExist(email)
      if (!checkEmail) throw CustomError.unauthorized('Invalid credentials')

      const user = await UserModel.findOne({ email })

      if (!BcryptjsAdapter.compare(password, user?.password!))
        throw CustomError.unauthorized('Invalid credentials')

      return UserMapper.userEntityFromObject(user!)
    } catch (error) {
      if (error instanceof CustomError) throw error
      throw CustomError.internalServer()
    }
  }
}
