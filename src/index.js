const express = require('express')
const db = require('../db/models')
const router = require('./routes/serieRoutes')
const actorRouter = require('./routes/actorRoutes')
const app = express()

app.use(express.json())

app.use('/series', router)
app.use('/actores', actorRouter)

const PORT = 3000

app.listen(PORT, async () => {
    console.log(`El servidor esta corriendo en el puerto ${PORT}`)
    await db.sequelize.sync()
})