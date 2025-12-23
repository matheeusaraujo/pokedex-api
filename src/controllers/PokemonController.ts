import { Request, Response } from 'express'
import prisma from '../../prisma/client'
import axios from 'axios'

// DESCOBRIR POKÉMON (Abastece a Pokedex Geral)
export async function discoverPokemon(req: Request, res: Response) {
  const { pokemonNameOrId } = req.body // Recebe 'pikachu' ou '25'

  if (!pokemonNameOrId) {
    return res.status(400).json({ message: 'Nome ou ID do Pokémon é obrigatório' })
  }

  try {
    //  Busca na PokeAPI
    const response = await axios.get(
      `https://pokeapi.co/api/v2/pokemon/${String(pokemonNameOrId).toLowerCase()}`
    )

    const data = response.data
    const { id: pokeApiId, name, sprites, types } = data

    // Salva ou atualiza na Pokedex Geral
    const pokemon = await prisma.pokemon.upsert({
      where: { pokeApiId: Number(pokeApiId) },
      update: {},
      create: {
        pokeApiId: Number(pokeApiId),
        name,
        image: sprites.front_default,
        type: types.map((t: any) => t.type.name).join(',')
      }
    })

    return res.status(201).json({ message: 'Pokémon adicionado à Pokedex!', pokemon })

  } catch (error: any) {
    if (error.response?.status === 404) {
      return res.status(404).json({ message: 'Pokémon não existe na PokeAPI' })
    }
    return res.status(500).json({ message: 'Erro ao abastecer Pokedex' })
  }
}

//  LISTAR POKEDEX GERAL
export async function listAllPokemons(req: Request, res: Response) {
  const pokemons = await prisma.pokemon.findMany({ orderBy: { pokeApiId: 'asc' } })
  return res.json(pokemons)
}