<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
import TheFooter from './components/TheFooter.vue'

</script>

<template>
  <div class="bg-dark min-h-screen font-sans text-cream selection:bg-gold selection:text-dark">
    <NavBar />
    
    <!-- Page Content with Transition -->
    <RouterView v-slot="{ Component }">
      <transition 
        name="fade" 
        mode="out-in"
        enter-active-class="transition duration-500 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-300 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <component :is="Component" />
      </transition>
    </RouterView>

    <!-- Global Footer -->
    <TheFooter />
  </div>
</template>
