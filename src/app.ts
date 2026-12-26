// Entry file for express
import express from 'express'
import { errorHandler } from './middlewares/errorHandler.js'
import { notFound } from './middlewares/notFound.js'
import cors from 'cors'
import { apiRouter } from './routes/index.js'
import path from 'node:path'

export function createApp () {

    const app = express()

    app.use(cors())
    app.use(express.json())
    app.use(express.urlencoded({extended: true}))
    app.use(express.static(path.join(process.cwd(), "/public/views")))
    app.use(express.static(path.join(process.cwd(), "/public")))

    app.use('/api', apiRouter)

    app.use(notFound)

    app.use(errorHandler)

    return app
}