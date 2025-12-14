<template>
  <div class="search-page">
    <h1 class="page-title">Cerca Pokémon</h1>
    
    <SearchBar @search="handleSearch" />

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Carregant Pokémon...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>❌ {{ error }}</p>
    </div>

    <div v-else-if="results.length > 0" class="results">
      <ItemCard
        v-for="pokemon in results"
        :key="pokemon.id"
        :item="pokemon"
      >
        <template #actions>
          <button
            @click="store.toggleFavorite(pokemon)"
            :class="['favorite-button', { active: store.isFavorite(pokemon.id) }]"
          >
            {{ store.isFavorite(pokemon.id) ? '❤️' : '🤍' }}
            {{ store.isFavorite(pokemon.id) ? 'Favorit' : 'Afegir a favorits' }}
          </button>
        </template>
      </ItemCard>
    </div>

    <div v-else class="empty">
      <p>🔍 Cerca un Pokémon per començar</p>
    </div>

    <!-- Paginació -->
    <PaginationControls
      v-if="!loading && results.length > 0 && !query"
      :current-page="currentPage"
      :total-pages="totalPages"
      :total-count="totalCount"
      :items-per-page="20"
      :has-next-page="hasNextPage"
      :has-previous-page="hasPreviousPage"
      @next="nextPage"
      @previous="previousPage"
      @goto="goToPage"
    />
  </div>
</template>

<script setup>
import SearchBar from '../components/SearchBar.vue'
import ItemCard from '../components/ItemCard.vue'
import PaginationControls from '../components/PaginationControls.vue'
import { useSearch } from '../composables/useSearch'
import { useFavoritesStore } from '../stores/favoritesStore'
import { onMounted } from 'vue'

const store = useFavoritesStore()
const { 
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
} = useSearch()

const handleSearch = async (searchQuery) => {
  query.value = searchQuery
  await search(1) // Sempre començar a la pàgina 1 quan es fa una cerca nova
}

// Carregar els primers pokémon al muntar el component
onMounted(() => {
  search(1)
})
</script>

<style scoped>
.search-page {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.page-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: #2d3748;
}

.loading,
.error,
.empty {
  text-align: center;
  padding: 4rem 2rem;
  font-size: 1.25rem;
  color: #718096;
}

.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error {
  color: #e53e3e;
}

.results {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.favorite-button {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.favorite-button:hover {
  border-color: #667eea;
  background: #f7fafc;
}

.favorite-button.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: transparent;
}
</style>
