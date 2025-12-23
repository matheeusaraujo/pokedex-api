import { Router } from 'express'
import { addPokemonToTeam, listMyPokemons, deletePokemon } from '../controllers/TeamController' 
import { authMiddleware } from '../middlewares/AuthMiddleware' 

const router = Router()

router.post('/add', authMiddleware, addPokemonToTeam) // Pega do catálogo e põe no time
router.get('/me', authMiddleware, listMyPokemons)      // Vê o seu time
router.delete('/remove/:id', authMiddleware, deletePokemon)


export default router