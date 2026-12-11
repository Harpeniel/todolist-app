const express = require('express')
const {join} = require('node:path')
const db = require('./db/todos.js')
const app = express()
const port = process.env.PORT || 3000
app.use(express.static('public'))
app.use(express.json())

app.get('/', (req, res) => {
    res.sendFile(join(__dirname, '/views/index.html'))
})

app.get('/todos', (req, res) => {
    res.json(db.todosInStorage)
})
app.post('/todos', (req, res) => {
    db.onUpdateStorage(req.body)
    res.json({message: 'todo added', data: req.body[0]})
})
app.delete('/todos/:id', (req, res) => {
    const todoDeleted = req.body[0]
    db.onUpdateStorage(req.body.slice(1))
    res.json({message: 'todo deleted', data: todoDeleted})

})

app.patch('/todos/:id', (req, res) => {
    const todoToggled = req.body[0]
    db.onUpdateStorage(req.body.slice(1))
    res.json({message: 'todo toggled', data: todoToggled})

})
app.put('/todos/:id', (req, res) => {
    const todoEdited = req.body[0]
    db.onUpdateStorage(req.body.slice(1))
    res.json({message: 'todo updated', data: todoEdited})

})
app.use((req, res) => {
    res.json({message: '404: page not found', data: 'no data'})
})
app.listen(port, () => console.log(`Server listen at http://localhost:${port}`))
