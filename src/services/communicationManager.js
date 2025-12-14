import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const searchPokemon = async (query, offset = 0, limit = 20) => {
  try {
    // Cercar per nom específic
    if (query) {
      const response = await apiClient.get(`/pokemon/${query.toLowerCase()}`)
      return { 
        results: [response.data],
        count: 1,
        next: null,
        previous: null
      }
    }
    
    // Obtenir llista amb paginació
    const response = await apiClient.get('/pokemon', {
      params: { limit, offset }
    })
    
    // Obtenir detalls de cada pokémon
    const detailedPokemon = await Promise.all(
      response.data.results.map(async (pokemon) => {
        const details = await apiClient.get(pokemon.url)
        return details.data
      })
    )
    
    return { 
      results: detailedPokemon,
      count: response.data.count,
      next: response.data.next,
      previous: response.data.previous
    }
  } catch (error) {
    console.error('Error cercant pokémon:', error)
    throw error
  }
}

export const getPokemonById = async (id) => {
  try {
    const response = await apiClient.get(`/pokemon/${id}`)
    return response.data
  } catch (error) {
    console.error('Error obtenint detalls del pokémon:', error)
    throw error
  }
}

export default {
  searchPokemon,
  getPokemonById
}
