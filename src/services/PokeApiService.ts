import axios from 'axios'
import { prisma } from '../../prisma/client'

export async function getOrCreatePokemon(pokeApiId: number) {
  // 1️⃣ Verifica se já existe no banco
  const existing = await prisma.pokemon.findUnique({
    where: { pokeApiId }
  })

  if (existing) return existing

  // 2️⃣ Busca na PokeAPI
  const { data } = await axios.get(
    `https://pokeapi.co/api/v2/pokemon/${pokeApiId}`
  )

  const pokemon = await prisma.pokemon.create({
    data: {
      pokeApiId: data.id,
      name: data.name,
      type: data.types[0].type.name,
      image: data.sprites.front_default
    }
  })

  return pokemon
}
