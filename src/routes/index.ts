import {Router} from 'express'
import { todoRouter } from './todos.routes.js'

export const apiRouter = Router()

apiRouter.use('/todos', todoRouter)