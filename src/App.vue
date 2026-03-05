<script setup>
import AppNavBar from './components/AppNavBar.vue';

</script>

<template>
  <AppNavBar />
  <Transition name="fade" mode="out-in">
    <router-view />
  </Transition>
</template>

<style scoped>
  .fade-enter-active, .fade-leave-active {
    transition: opacity .5s ease;
  }

  .fade-enter-from, .fade-leave-to {
    opacity: 0
  }
</style>
