import jwt, { SignOptions } from 'jsonwebtoken'
import { envs } from './envs'

export type ExpiresIn = `${number}` | `${number}${string}`

const secretSeed = envs.JWT_SEED

export class JwtAdapter {
  static generationToken(
    payload: Record<string, unknown>,
    duration: ExpiresIn = '2h',
  ): Promise<string | null> {
    const options: SignOptions = { expiresIn: duration as any }

    return new Promise((resolve) => {
      try {
        const token = jwt.sign(payload, secretSeed, options)
        resolve(token ?? null)
      } catch {
        resolve(null)
      }
    })
  }

  static validateToken<T>(token: string): Promise<T | null> {
    return new Promise((resolve) => {
      jwt.verify(token, secretSeed, (err, decoded) => {
        console.log({ token, err })
        if (err) return resolve(null)
        resolve(decoded as T)
      })
    })
  }
}
