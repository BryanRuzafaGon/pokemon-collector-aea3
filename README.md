# 🐾 Pokémon Collector

Col·leccionista digital de Pokémon amb Vue 3, Vue Router, Pinia i Composables.

## 🚀 Executar

```bash
npm install
npm run dev
```

Obre: http://localhost:5173

## 📦 Tecnologies

- Vue 3 + Composition API
- Vue Router (navegació SPA)
- Pinia (gestió d'estat)
- Axios (HTTP)
- PokeAPI

## 📁 Estructura

```
src/
├── components/    # ItemCard, SearchBar, TheNavbar
├── composables/   # useApi, useSearch, usePokemonDetail
├── router/        # Configuració de rutes
├── services/      # communicationManager
├── stores/        # favoritesStore (Pinia)
└── views/         # Home, Search, Favorites, Detail
```

## ✨ Funcionalitats

- Cerca Pokémon per nom
- Paginació (20 per pàgina)
- Favorits
- Detalls complets

## 🔧 Build

```bash
npm run build
```
