<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue';
</script>

<template>
  <main>
    <HeroSection />
    
    <section class="py-24 bg-dark text-center relative z-10">
      <div v-motion-fade-visible class="max-w-4xl mx-auto px-6">
        <h2 class="text-4xl font-serif text-gold mb-8">Nuestra Esencia</h2>
        <p class="text-cream-light text-xl leading-relaxed font-light">
          En <span class="text-gold">BlueMoon</span>, combinamos la técnica experta con productos de la más alta calidad para realzar tu belleza natural.
          Cada visita es un ritual de relajación y transformación diseñado exclusivamente para ti.
        </p>
      </div>
    </section>
  </main>
</template>
