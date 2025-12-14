<template>
  <nav class="navbar">
    <div class="navbar-brand">
      <h1>🐾 Pokémon Collector</h1>
    </div>
    <div class="navbar-links">
      <router-link to="/" class="nav-link">Home</router-link>
      <router-link to="/search" class="nav-link">Cerca</router-link>
      <router-link to="/favorites" class="nav-link">
        Favorits
        <span v-if="favoritesCount > 0" class="badge">{{ favoritesCount }}</span>
      </router-link>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '../stores/favoritesStore'

const store = useFavoritesStore()
const favoritesCount = computed(() => store.favoritesCount)
</script>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.navbar-brand h1 {
  color: white;
  margin: 0;
  font-size: 1.5rem;
}

.navbar-links {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
}

.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.3);
}

.badge {
  background: #ff6b6b;
  color: white;
  padding: 0.2rem 0.5rem;
  border-radius: 12px;
  font-size: 0.75rem;
  margin-left: 0.5rem;
}
</style>
