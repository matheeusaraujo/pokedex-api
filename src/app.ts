import express from 'express'
import cors from 'cors'
import authRoutes from './routes/AuthRoutes'
import pokemonRoutes from './routes/PokemonRoutes'
import teamRoutes from './routes/TeamRoutes'

const app = express()

app.use(cors())
app.use(express.json())

// Rotas
app.use('/auth', authRoutes)
app.use('/pokemons', pokemonRoutes)
app.use('/teams', teamRoutes)

export default app
