import { Request, Response } from 'express'
import prisma from '../../prisma/client'
import teamService from '../services/TeamServices'


// 🔹 ADICIONAR AO TIME (Somente o que já existe no banco)
export async function addPokemonToTeam(req: Request, res: Response) {
  const { pokemonId } = req.body // Espera o UUID gerado pelo seu banco

  try {
    const userId = req.userId

    // 1. Verifica se o Pokémon existe no catálogo geral
    const pokemon = await prisma.pokemon.findUnique({ where: { id: pokemonId } })
    if (!pokemon) {
      return res.status(404).json({ message: 'Pokémon não encontrado no catálogo. Use o Discover primeiro.' })
    }

    // 2. Garante existência do Time
    let team = await prisma.team.findUnique({ where: { userId } })
    if (!team) {
      team = await prisma.team.create({ data: { userId } })
    }

    // 3. Cria o vínculo
    await prisma.teamPokemon.create({
      data: {
        teamId: team.id,
        pokemonId: pokemon.id
      }
    })

    return res.status(201).json({ message: 'Adicionado ao time!', pokemon })

  } catch (error: any) {
    if (error.code === 'P2002') { // Erro de unicidade do Prisma
      return res.status(400).json({ message: 'Este Pokémon já está no seu time' })
    }
    return res.status(500).json({ message: 'Erro ao adicionar ao time' })
  }
}

// 🔹 3. ABA MEU TIME: Lista apenas os pokémons do usuário logado
export async function listMyPokemons(req: Request, res: Response) {
  try {
    const userId = req.userId
    
    if (!userId) return res.status(401).json({ message: "Usuário não autenticado" })

    const team = await teamService.getMyTeam(userId)

    if (!team) {
      return res.json([])
    }

    return res.json(team)
  } catch (error: any) {
    return res.status(500).json({ message: "Erro ao listar time", error: error.message })
  }
}

// 🔹 4. REMOVER DO TIME: Deleta apenas o vínculo (TeamPokemon)
export async function deletePokemon(req: Request, res: Response) {
  try {
    const userId = req.userId
    const { id } = req.params // Usando 'id' conforme a rota /teams/remove/:id

    if (!userId) return res.status(401).json({ message: "Usuário não autenticado" })

    // O service agora deve usar prisma.teamPokemon.delete internamente
    const result = await teamService.deletePokemon(userId, id)
    
    return res.status(200).json(result)
  } catch (error: any) {
    // Se o Pokémon não estiver no time, o Prisma lança erro e cai aqui
    return res.status(400).json({ message: error.message })
  }
}