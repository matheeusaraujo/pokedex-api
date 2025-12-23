import { Router } from 'express'
import authRoutes from './AuthRoutes'
import pokemonRoutes from './PokemonRoutes'
import teamRoutes from './TeamRoutes'

const routes = Router()

routes.use(authRoutes)
routes.use(pokemonRoutes)
routes.use(teamRoutes)

export default routes
