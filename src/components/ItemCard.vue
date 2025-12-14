<template>
  <div class="item-card" @click="goToDetail">
    <div class="card-image">
      <img
        :src="item.sprites?.front_default || item.sprites?.other?.['official-artwork']?.front_default"
        :alt="item.name"
        loading="lazy"
      />
    </div>
    <div class="card-content">
      <h3 class="card-title">#{{ item.id }} {{ formatName(item.name) }}</h3>
      <div class="card-types">
        <span
          v-for="type in item.types"
          :key="type.type.name"
          :class="['type-badge', `type-${type.type.name}`]"
        >
          {{ type.type.name }}
        </span>
      </div>
      <div class="card-actions">
        <slot name="actions"></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const formatName = (name) => {
  return name.charAt(0).toUpperCase() + name.slice(1)
}

const goToDetail = (e) => {
  // No navegar si s'ha fet clic en un botó d'acció
  if (e.target.closest('.card-actions button')) {
    return
  }
  router.push(`/item/${props.item.id}`)
}
</script>

<style scoped>
.item-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.item-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.card-image {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.card-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.card-content {
  padding: 1.5rem;
}

.card-title {
  margin: 0 0 1rem 0;
  font-size: 1.25rem;
  color: #2d3748;
  text-transform: capitalize;
}

.card-types {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.type-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
  color: white;
  text-transform: capitalize;
}

/* Colors per cada tipus de Pokémon */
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

.card-actions {
  margin-top: 1rem;
}
</style>
