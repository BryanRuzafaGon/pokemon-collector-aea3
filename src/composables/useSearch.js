import { ref, computed } from 'vue'
import { useApi } from './useApi'

export const useSearch = () => {
  const api = useApi()

  const query = ref('')
  const results = ref([])
  const loading = ref(false)
  const error = ref(null)
  const currentPage = ref(1)
  const totalCount = ref(0)
  const itemsPerPage = 20

  const totalPages = computed(() => Math.ceil(totalCount.value / itemsPerPage))
  const hasNextPage = computed(() => currentPage.value < totalPages.value)
  const hasPreviousPage = computed(() => currentPage.value > 1)

  const search = async (page = 1) => {
    loading.value = true
    error.value = null
    currentPage.value = page

    const offset = (page - 1) * itemsPerPage

    try {
      if (query.value) {
        // Cercar per nom específic
        const response = await api.get(`/pokemon/${query.value.toLowerCase()}`)
        results.value = [response.data]
        totalCount.value = 1
      } else {
        // Obtenir llista amb paginació
        const response = await api.get('/pokemon', {
          params: { limit: itemsPerPage, offset }
        })
        
        totalCount.value = response.data.count
        
        // Obtenir detalls de cada pokémon
        const detailedPokemon = await Promise.all(
          response.data.results.map(async (pokemon) => {
            const details = await api.get(pokemon.url.replace(import.meta.env.VITE_API_BASE_URL, ''))
            return details.data
          })
        )
        
        results.value = detailedPokemon
      }
    } catch (e) {
      error.value = 'Error carregant dades.'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  const nextPage = () => {
    if (hasNextPage.value) {
      search(currentPage.value + 1)
    }
  }

  const previousPage = () => {
    if (hasPreviousPage.value) {
      search(currentPage.value - 1)
    }
  }

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages.value) {
      search(page)
    }
  }

  return { 
    query, 
    results, 
    loading, 
    error, 
    currentPage,
    totalPages,
    totalCount,
    hasNextPage,
    hasPreviousPage,
    search,
    nextPage,
    previousPage,
    goToPage
  }
}
