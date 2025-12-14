import { ref } from 'vue'
import { useApi } from './useApi'

export const usePokemonDetail = () => {
  const api = useApi()

  const pokemon = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetchPokemon = async (id) => {
    loading.value = true
    error.value = null

    try {
      const response = await api.get(`/pokemon/${id}`)
      pokemon.value = response.data
    } catch (e) {
      error.value = 'Error carregant els detalls del Pokémon'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  return { pokemon, loading, error, fetchPokemon }
}
