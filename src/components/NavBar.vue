<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink } from 'vue-router';

// State
const isOpen = ref(false);

// Navigation Links
const navLinks = [
  { name: 'Inicio', href: '/' },
  { name: 'Servicios', href: '/servicios' },
  { name: 'Nosotros', href: '/nosotros' },
  { name: 'Contacto', href: '/contacto' },
];

// Methods
const toggleMenu = () => {
  isOpen.value = !isOpen.value;
};
</script>

<template>
  <nav class="fixed w-full z-50 transition-all duration-300 bg-dark/80 backdrop-blur-md border-b border-gold-dark/20 text-cream">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-20">
        <!-- Logo -->
        <div class="flex-shrink-0 flex items-center">
          <RouterLink to="/" class="text-2xl font-serif font-bold text-gold tracking-wider hover:text-gold-light transition-colors">
            BlueMoon
          </RouterLink>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-8">
          <RouterLink v-for="link in navLinks" 
             :key="link.name" 
             :to="link.href"
             class="text-sm uppercase tracking-widest hover:text-gold transition-colors duration-300 relative group">
            {{ link.name }}
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
          </RouterLink>
          <RouterLink to="/reservar" class="px-6 py-2 bg-gold text-dark font-bold text-sm uppercase tracking-widest hover:bg-gold-light transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-gold/20" exact-active-class="bg-amber-500 text-neutral-900 font-bold">
            Reservar
          </RouterLink>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden flex items-center">
          <button @click="toggleMenu" class="text-cream hover:text-gold focus:outline-none">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path v-if="!isOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-show="isOpen" 
         v-motion
         :initial="{ opacity: 0, y: -20 }"
         :enter="{ opacity: 1, y: 0 }"
         class="md:hidden bg-dark-lighter border-t border-gold-dark/20">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
        <RouterLink v-for="link in navLinks" 
           :key="link.name" 
           :to="link.href"
           @click="toggleMenu"
           class="block px-3 py-2 text-base font-medium hover:text-gold hover:bg-dark-card transition-colors">
          {{ link.name }}
        </RouterLink>
        <RouterLink to="/reservar" class="block w-full text-center mt-4 px-6 py-3 bg-gold text-dark font-bold uppercase tracking-widest" exact-active-class="bg-amber-500 text-neutral-900 font-bold">
          Reservar Cita
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* Estilo para el enlace activo exacto (ej: solo Inicio cuando estás en /) */
.router-link-exact-active {
  color: #D4AF37; /* text-gold */
}
.router-link-exact-active span {
  width: 100% !important;
}

/* 
  Si quieres que las subpáginas también iluminen el padre, usa .router-link-active 
  Pero para un menú plano, exacta suele ser mejor.
*/
</style>
