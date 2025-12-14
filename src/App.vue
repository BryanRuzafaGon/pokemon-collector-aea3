<script setup>
import TheNavbar from './components/TheNavbar.vue'
</script>

<template>
  <div id="app">
    <TheNavbar />
    <router-view />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}
</style>
