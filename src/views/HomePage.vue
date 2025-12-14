<template>
  <div class="home-page">
    <div class="hero">
      <h1 class="hero-title">🐾 Benvingut al Pokémon Collector</h1>
      <p class="hero-subtitle">
        La teva col·lecció digital de Pokémon a l'abast de la mà
      </p>
      <div class="hero-features">
        <div class="feature">
          <div class="feature-icon">🔍</div>
          <h3>Cerca</h3>
          <p>Troba tots els Pokémon que vulguis</p>
        </div>
        <div class="feature">
          <div class="feature-icon">❤️</div>
          <h3>Favorits</h3>
          <p>Desa els teus Pokémon preferits</p>
        </div>
        <div class="feature">
          <div class="feature-icon">📊</div>
          <h3>Detalls</h3>
          <p>Consulta estadístiques i habilitats</p>
        </div>
      </div>
      <router-link to="/search" class="cta-button">
        Començar a cercar
      </router-link>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home-page {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero {
  text-align: center;
  max-width: 900px;
  padding: 2rem;
}

.hero-title {
  font-size: 3rem;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.5rem;
  color: #718096;
  margin-bottom: 3rem;
}

.hero-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.feature {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.feature:hover {
  transform: translateY(-8px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: #2d3748;
}

.feature p {
  color: #718096;
}

.cta-button {
  display: inline-block;
  padding: 1rem 3rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-size: 1.25rem;
  font-weight: 600;
  transition: transform 0.3s ease;
}

.cta-button:hover {
  transform: scale(1.05);
}
</style>
