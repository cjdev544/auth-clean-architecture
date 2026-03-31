import { Validators } from '../../../config'

export class LoginUserDto {
  constructor(
    public email: string,
    public password: string,
  ) {}

  static login(object: { [key: string]: any }): [string?, LoginUserDto?] {
    const { email, password } = object
    if (!email) return ['Missing email']
    if (!password) return ['Missing password']
    if (!Validators.email.test(email)) return ['Email is not valid']

    return [undefined, new LoginUserDto(email.toLowerCase(), password)]
  }
}
