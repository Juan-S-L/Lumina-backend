const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")

const app = express()

// acceso a mis rutas
const authRouter = require("./router/auth.routes")
const movieRouter = require("./router/movie.routes")

// config
dotenv.config()
app.use(cors())
app.use(express.json())

// rutas
app.use("/api/users", authRouter)
app.use("/api/movies", movieRouter)

// base de datos
const dbConection = require("./config/database")
dbConection()

const PUERTO = process.env.PUERTO

app.listen(PUERTO, () => {
    console.log("Seeeeervidor actualizandooo automaticamente");
    
})