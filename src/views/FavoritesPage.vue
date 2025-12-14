<template>
  <div class="favorites-page">
    <h1 class="page-title">Els meus Pokémon Favorits</h1>

    <div v-if="store.favorites.length === 0" class="empty">
      <p>💔 Encara no tens cap Pokémon favorit</p>
      <router-link to="/search" class="link-button">
        Anar a cercar
      </router-link>
    </div>

    <div v-else>
      <div class="stats">
        <p>Tens <strong>{{ store.favoritesCount }}</strong> Pokémon favorits</p>
      </div>

      <div class="results">
        <ItemCard
          v-for="pokemon in store.favorites"
          :key="pokemon.id"
          :item="pokemon"
        >
          <template #actions>
            <button
              @click="store.removeFavorite(pokemon.id)"
              class="remove-button"
            >
              ❌ Eliminar de favorits
            </button>
          </template>
        </ItemCard>
      </div>
    </div>
  </div>
</template>

<script setup>
import ItemCard from '../components/ItemCard.vue'
import { useFavoritesStore } from '../stores/favoritesStore'

const store = useFavoritesStore()
</script>

<style scoped>
.favorites-page {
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

.empty {
  text-align: center;
  padding: 4rem 2rem;
}

.empty p {
  font-size: 1.5rem;
  color: #718096;
  margin-bottom: 2rem;
}

.link-button {
  display: inline-block;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: transform 0.3s ease;
}

.link-button:hover {
  transform: scale(1.05);
}

.stats {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 1.25rem;
  color: #4a5568;
}

.stats strong {
  color: #667eea;
}

.results {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

.remove-button {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #fc8181;
  background: white;
  color: #c53030;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.remove-button:hover {
  background: #fff5f5;
  border-color: #e53e3e;
}
</style>
