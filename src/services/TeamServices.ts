import prisma from '../../prisma/client'


class TeamService {
  async getOrCreateTeam(userId: string) {
    let team = await prisma.team.findUnique({
      where: { userId },
      include: { pokemons: true }
    })

    if (!team) {
      team = await prisma.team.create({
        data: { userId },
        include: { pokemons: true }
      })
    }

    return team
  }

  async addPokemon(userId: string, pokemonId: string) {
    const team = await this.getOrCreateTeam(userId)

    if (team.pokemons.length >= 6) {
      throw new Error('O time já possui 6 Pokémon')
    }

    const alreadyExists = team.pokemons.some(
      p => p.pokemonId === pokemonId
    )

    if (alreadyExists) {
      throw new Error('Este Pokémon já está no time')
    }

    // ADICIONA SOMENTE NA TABELA DE LIGAÇÃO
    await prisma.teamPokemon.create({
      data: {
        teamId: team.id,
        pokemonId
      }
    })

    return { message: 'Pokémon adicionado ao time' }
  }

  async deletePokemon(userId: string, pokemonId: string) {
  
  const team = await prisma.team.findUnique({
    where: { userId }
  });

  if (!team) throw new Error('Time não encontrado');

  
  try {
    await prisma.teamPokemon.delete({
      where: {
        teamId_pokemonId: {
          teamId: team.id,
          pokemonId: pokemonId 
        }
      }
    });

    return { message: 'Pokémon removido do seu time com sucesso.' };
  } catch (error) {
    
    throw new Error('Este Pokémon não está no seu time ou já foi removido.');
  }
}

  async getMyTeam(userId: string) {
    const team = await prisma.team.findUnique({
      where: { userId },
      include: {
        pokemons: {
          include: { pokemon: true }
        }
      }
    })

    if (!team) return []

    // Mapeia para retornar a lista de pokémons sem a estrutura da tabela de ligação
    return team.pokemons.map(tp => tp.pokemon)
  }
}

export default new TeamService()