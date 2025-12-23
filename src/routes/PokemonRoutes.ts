import { Router } from 'express'
import { discoverPokemon, listAllPokemons } from '../controllers/PokemonController'


const router = Router()

router.post('/discover', discoverPokemon) // Alimenta o catálogo
router.get('/', listAllPokemons)

export default router
