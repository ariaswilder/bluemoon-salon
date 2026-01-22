<template>
  <div class="relative h-screen w-full overflow-hidden">
     <!-- Background with overlay -->
     <div class="absolute inset-0 z-0">
        <img src="/hero-bg.png" alt="Luxury Salon" class="w-full h-full object-cover scale-105 animate-slow-zoom" />
        <div class="absolute inset-0 bg-dark/40"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent"></div>
     </div>
     
     <!-- Content -->
     <div class="relative z-10 flex flex-col justify-center items-center h-full text-center px-4">
        <h1 
           v-motion
           :initial="{ opacity: 0, y: 100 }"
           :enter="{ opacity: 1, y: 0, transition: { duration: 1000, ease: 'easeOut' } }"
           class="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-cream mb-6 hero-text-shadow"
        >
           Descubre tu <br/> <span class="text-gold italic">Verdadera Belleza</span>
        </h1>
        
        <p 
           v-motion
           :initial="{ opacity: 0, y: 50 }"
           :enter="{ opacity: 1, y: 0, transition: { duration: 1000, delay: 300, ease: 'easeOut' } }"
           class="text-lg md:text-2xl font-sans font-light text-cream-light max-w-2xl mb-12 tracking-wide leading-relaxed"
        >
           Una experiencia de lujo y cuidado personalizado <br class="hidden md:block"/> en el corazón de la ciudad.
        </p>
        
        <div 
           v-motion
           :initial="{ opacity: 0, scale: 0.9 }"
           :enter="{ opacity: 1, scale: 1, transition: { duration: 800, delay: 600 } }"
           class="flex flex-col md:flex-row gap-6"
        >
          <RouterLink to="/reservar" class="px-10 py-4 bg-gold text-dark border-2 border-gold font-bold uppercase tracking-[0.15em] hover:bg-transparent hover:text-gold transition-all duration-300">
             Reservar Cita
          </RouterLink>
          <RouterLink to="/servicios" class="px-10 py-4 bg-transparent border-2 border-cream text-cream font-bold uppercase tracking-[0.15em] hover:bg-cream hover:text-dark transition-all duration-300">
             Ver Servicios
          </RouterLink>
        </div>
     </div>
  </div>
</template>

<style scoped>
.animate-slow-zoom {
  animation: zoom 20s infinite alternate;
}

@keyframes zoom {
  from { transform: scale(1); }
  to { transform: scale(1.1); }
}

.hero-text-shadow {
  text-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
}
</style>
