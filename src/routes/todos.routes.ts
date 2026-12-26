import {Router} from 'express'
import { createTodo, deleteTodo, getTodoById, getTodos, updateTodoStatus, updateTodoTitle } from '../services/todos.service.js'


export const todoRouter = Router()

todoRouter.post("/", async (req, res, next) => {
    try {
        const todo = await createTodo(req.body.title)
         res.status(201).json({
        success: true,
        data: {
            todo
        }
    })
    } catch(error) {
        next(error)
    }
})

todoRouter.get('/', async(req,res, next) => {
    try {
        const todos = await getTodos()
        res.status(200).json({
            success: true,
            data: todos
        })
    } catch (error) {
        next(error)
    }
})

todoRouter.get('/:todoId', async (req, res, next) => {
    try {
        const todo = await getTodoById(req.params.todoId)
        res.status(200).json({
            success: true,
            data: todo
        })

    } catch (error) {
        next (error)
    }
})

todoRouter.patch('/:todoId/title', async (req, res, next) => {
    try {
        const todo = await updateTodoTitle(req.params.todoId, req.body.title)
        
        res.status(200).json({
            success: true,
            data: todo
        })
    } catch (error) {
        next(error)
    }
})
todoRouter.patch('/:todoId/toggle', async (req, res, next) => {
    try {
        const todo = await updateTodoStatus(req.params.todoId)
        
        res.status(200).json({
            success: true,
            data: todo
        })
    } catch (error) {
        next(error)
    }
})

todoRouter.delete('/:todoId', async (req, res, next) => {
    try {
        await deleteTodo(req.params.todoId)
        
        res.status(200).json({
            success: true,
            message: 'Todo deleted successfully'
        })
    } catch(error) {
        next(error)
    }
})