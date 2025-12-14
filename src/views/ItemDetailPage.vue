<template>
  <div class="item-detail-page">
    <button @click="goBack" class="back-button">← Tornar</button>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Carregant detalls...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>❌ {{ error }}</p>
    </div>

    <div v-else-if="pokemon" class="detail-container">
      <div class="detail-header">
        <div class="detail-image">
          <img
            :src="pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default"
            :alt="pokemon.name"
          />
        </div>
        <div class="detail-info">
          <h1 class="pokemon-name">#{{ pokemon.id }} {{ formatName(pokemon.name) }}</h1>
          <div class="pokemon-types">
            <span
              v-for="type in pokemon.types"
              :key="type.type.name"
              :class="['type-badge', `type-${type.type.name}`]"
            >
              {{ type.type.name }}
            </span>
          </div>
          <button
            @click="store.toggleFavorite(pokemon)"
            :class="['favorite-button-large', { active: store.isFavorite(pokemon.id) }]"
          >
            {{ store.isFavorite(pokemon.id) ? '❤️ Favorit' : '🤍 Afegir a favorits' }}
          </button>
        </div>
      </div>

      <div class="detail-sections">
        <div class="section">
          <h2>📊 Estadístiques Base</h2>
          <div class="stats-grid">
            <div
              v-for="stat in pokemon.stats"
              :key="stat.stat.name"
              class="stat-item"
            >
              <div class="stat-name">{{ formatStatName(stat.stat.name) }}</div>
              <div class="stat-bar">
                <div
                  class="stat-fill"
                  :style="{ width: `${(stat.base_stat / 255) * 100}%` }"
                ></div>
                <span class="stat-value">{{ stat.base_stat }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="section">
          <h2>⚡ Habilitats</h2>
          <div class="abilities">
            <span
              v-for="ability in pokemon.abilities"
              :key="ability.ability.name"
              class="ability-badge"
            >
              {{ formatName(ability.ability.name) }}
              <span v-if="ability.is_hidden" class="hidden-badge">(Oculta)</span>
            </span>
          </div>
        </div>

        <div class="section">
          <h2>📏 Característiques Físiques</h2>
          <div class="physical-stats">
            <div class="physical-stat">
              <span class="label">Alçada:</span>
              <span class="value">{{ (pokemon.height / 10).toFixed(1) }} m</span>
            </div>
            <div class="physical-stat">
              <span class="label">Pes:</span>
              <span class="value">{{ (pokemon.weight / 10).toFixed(1) }} kg</span>
            </div>
            <div class="physical-stat">
              <span class="label">Experiència Base:</span>
              <span class="value">{{ pokemon.base_experience }}</span>
            </div>
          </div>
        </div>

        <div class="section">
          <h2>🎨 Sprites</h2>
          <div class="sprites">
            <img v-if="pokemon.sprites.front_default" :src="pokemon.sprites.front_default" alt="Front" />
            <img v-if="pokemon.sprites.back_default" :src="pokemon.sprites.back_default" alt="Back" />
            <img v-if="pokemon.sprites.front_shiny" :src="pokemon.sprites.front_shiny" alt="Shiny Front" />
            <img v-if="pokemon.sprites.back_shiny" :src="pokemon.sprites.back_shiny" alt="Shiny Back" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePokemonDetail } from '../composables/usePokemonDetail'
import { useFavoritesStore } from '../stores/favoritesStore'

const route = useRoute()
const router = useRouter()
const store = useFavoritesStore()

const { pokemon, loading, error, fetchPokemon } = usePokemonDetail()

const formatName = (name) => {
  return name.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ')
}

const formatStatName = (name) => {
  const names = {
    'hp': 'HP',
    'attack': 'Atac',
    'defense': 'Defensa',
    'special-attack': 'Atac Especial',
    'special-defense': 'Defensa Especial',
    'speed': 'Velocitat'
  }
  return names[name] || name
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  fetchPokemon(route.params.id)
})
</script>

<style scoped>
.item-detail-page {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.back-button {
  padding: 0.5rem 1rem;
  background: white;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 2rem;
  transition: all 0.3s ease;
}

.back-button:hover {
  border-color: #667eea;
  background: #f7fafc;
}

.loading,
.error {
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

.detail-container {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.detail-header {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
  align-items: center;
}

.detail-image {
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 16px;
  padding: 2rem;
}

.detail-image img {
  max-width: 100%;
  height: auto;
}

.pokemon-name {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #2d3748;
  text-transform: capitalize;
}

.pokemon-types {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.type-badge {
  padding: 0.5rem 1.5rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  color: white;
  text-transform: capitalize;
}

/* Colors per cada tipus */
.type-normal { background: #A8A878; }
.type-fire { background: #F08030; }
.type-water { background: #6890F0; }
.type-electric { background: #F8D030; }
.type-grass { background: #78C850; }
.type-ice { background: #98D8D8; }
.type-fighting { background: #C03028; }
.type-poison { background: #A040A0; }
.type-ground { background: #E0C068; }
.type-flying { background: #A890F0; }
.type-psychic { background: #F85888; }
.type-bug { background: #A8B820; }
.type-rock { background: #B8A038; }
.type-ghost { background: #705898; }
.type-dragon { background: #7038F8; }
.type-dark { background: #705848; }
.type-steel { background: #B8B8D0; }
.type-fairy { background: #EE99AC; }

.favorite-button-large {
  width: 100%;
  padding: 1rem;
  border: 2px solid #e0e0e0;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.25rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.favorite-button-large:hover {
  border-color: #667eea;
  background: #f7fafc;
}

.favorite-button-large.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: transparent;
}

.detail-sections {
  display: grid;
  gap: 2rem;
}

.section {
  background: #f7fafc;
  padding: 2rem;
  border-radius: 12px;
}

.section h2 {
  margin-top: 0;
  margin-bottom: 1.5rem;
  color: #2d3748;
  font-size: 1.5rem;
}

.stats-grid {
  display: grid;
  gap: 1rem;
}

.stat-item {
  display: grid;
  grid-template-columns: 150px 1fr;
  align-items: center;
  gap: 1rem;
}

.stat-name {
  font-weight: 600;
  color: #4a5568;
}

.stat-bar {
  position: relative;
  background: #e2e8f0;
  height: 30px;
  border-radius: 15px;
  overflow: hidden;
}

.stat-fill {
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: width 0.5s ease;
}

.stat-value {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  font-weight: 600;
  color: #2d3748;
  font-size: 0.875rem;
}

.abilities {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.ability-badge {
  padding: 0.75rem 1.5rem;
  background: white;
  border-radius: 8px;
  font-weight: 600;
  color: #4a5568;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.hidden-badge {
  color: #9f7aea;
  font-size: 0.875rem;
  margin-left: 0.5rem;
}

.physical-stats {
  display: grid;
  gap: 1rem;
}

.physical-stat {
  display: flex;
  justify-content: space-between;
  padding: 1rem;
  background: white;
  border-radius: 8px;
}

.physical-stat .label {
  font-weight: 600;
  color: #4a5568;
}

.physical-stat .value {
  color: #667eea;
  font-weight: 700;
}

.sprites {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.sprites img {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

@media (max-width: 768px) {
  .detail-header {
    grid-template-columns: 1fr;
  }
  
  .stat-item {
    grid-template-columns: 1fr;
  }
}
</style>
