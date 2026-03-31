import { Validators } from '../../../config'

export class RegisterUserDto {
  private constructor(
    public name: string,
    public email: string,
    public password: string,
    public role: string[],
    public img?: string,
  ) {}

  static create(object: { [key: string]: any }): [string?, RegisterUserDto?] {
    const { name, email, password, role, img } = object

    if (!name) return ['Missing name']
    if (!email) return ['Missing email']
    if (!Validators.email.test(email)) return ['Email is not valid']
    if (!password) return ['Missing password']
    if (password.length < 6)
      return ['Password must contain at least 6 characters']

    return [
      undefined,
      new RegisterUserDto(name, email.toLowerCase(), password, role, img),
    ]
  }
}
