import { CustomError, UserEntity } from '../../domain'

export class UserMapper {
  static userEntityFromObject(object: { [key: string]: any }) {
    const { _id, id, name, email, password, role, img } = object

    if (!_id || !id) throw CustomError.badRequest('id missing')

    return new UserEntity(_id || id, name, email, password, role, img)
  }
}
