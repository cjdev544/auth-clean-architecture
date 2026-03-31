import express, { Router } from 'express'
import morgan from 'morgan'

interface Options {
  port: number
  routes: Router
}

export class Server {
  private app = express()
  private readonly port: number
  private readonly routes: Router

  constructor(options: Options) {
    const { routes, port } = options
    this.port = port
    this.routes = routes
  }

  private middlewares() {
    this.app.use(morgan('dev'))
    this.app.use(express.json())
    this.app.use(express.urlencoded({ extended: true }))
  }

  public async start() {
    this.middlewares()
    this.app.use(this.routes)

    this.app.listen(this.port, () => {
      console.log(`Server run on port: ${this.port}`)
    })
  }
}
