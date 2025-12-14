<template>
  <div class="pagination">
    <div class="pagination-info">
      <p>Mostrant Pokémon {{ startItem }} - {{ endItem }} de {{ totalCount }}</p>
      <p class="page-info">Pàgina {{ currentPage }} de {{ totalPages }}</p>
    </div>

    <div class="pagination-controls">
      <button 
        @click="$emit('previous')" 
        :disabled="!hasPreviousPage"
        class="pagination-button"
      >
        ← Anterior
      </button>

      <div class="page-numbers">
        <button
          v-for="page in visiblePages"
          :key="page"
          @click="$emit('goto', page)"
          :class="['page-number', { active: page === currentPage }]"
        >
          {{ page }}
        </button>
      </div>

      <button 
        @click="$emit('next')" 
        :disabled="!hasNextPage"
        class="pagination-button"
      >
        Següent →
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: {
    type: Number,
    required: true
  },
  totalPages: {
    type: Number,
    required: true
  },
  totalCount: {
    type: Number,
    required: true
  },
  itemsPerPage: {
    type: Number,
    default: 20
  },
  hasNextPage: {
    type: Boolean,
    required: true
  },
  hasPreviousPage: {
    type: Boolean,
    required: true
  }
})

defineEmits(['next', 'previous', 'goto'])

const startItem = computed(() => (props.currentPage - 1) * props.itemsPerPage + 1)
const endItem = computed(() => Math.min(props.currentPage * props.itemsPerPage, props.totalCount))

const visiblePages = computed(() => {
  const pages = []
  const maxVisible = 7
  
  if (props.totalPages <= maxVisible) {
    // Mostrar totes les pàgines
    for (let i = 1; i <= props.totalPages; i++) {
      pages.push(i)
    }
  } else {
    // Mostrar pàgines amb el·lipsis
    if (props.currentPage <= 4) {
      for (let i = 1; i <= 5; i++) pages.push(i)
      pages.push('...')
      pages.push(props.totalPages)
    } else if (props.currentPage >= props.totalPages - 3) {
      pages.push(1)
      pages.push('...')
      for (let i = props.totalPages - 4; i <= props.totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      pages.push('...')
      for (let i = props.currentPage - 1; i <= props.currentPage + 1; i++) pages.push(i)
      pages.push('...')
      pages.push(props.totalPages)
    }
  }
  
  return pages
})
</script>

<style scoped>
.pagination {
  margin-top: 3rem;
  padding: 2rem;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.pagination-info {
  text-align: center;
  margin-bottom: 1.5rem;
}

.pagination-info p {
  margin: 0.25rem 0;
  color: #4a5568;
  font-weight: 500;
}

.page-info {
  font-size: 0.875rem;
  color: #718096;
}

.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.pagination-button {
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.pagination-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.pagination-button:disabled {
  background: #e2e8f0;
  color: #a0aec0;
  cursor: not-allowed;
  transform: none;
}

.page-numbers {
  display: flex;
  gap: 0.5rem;
}

.page-number {
  min-width: 40px;
  padding: 0.5rem 0.75rem;
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  color: #4a5568;
  transition: all 0.3s ease;
}

.page-number:hover:not(.active) {
  border-color: #667eea;
  color: #667eea;
}

.page-number.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: transparent;
}

@media (max-width: 768px) {
  .pagination-controls {
    flex-direction: column;
  }
  
  .page-numbers {
    order: -1;
  }
}
</style>
