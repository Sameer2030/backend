require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

const data = {
    "id": "1",
    "name": "Sam",
    "age": 21,
    "email": "samatreja#0@gmail.com"
  }
  

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/file', (req, res) => {
    res.send("File executed successfully")
})

app.get('/sam', (req,res) => {
    res.send("It's my server")
})

app.get('/github', (req,res) =>{
    res.json(data)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})