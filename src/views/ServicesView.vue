<script setup lang="ts">
import { ref } from 'vue';

const selectedService = ref<any>(null);

const openModal = (item: any) => {
  selectedService.value = item;
};

const closeModal = () => {
  selectedService.value = null;
};

const services = [
  {
    category: 'Cabello',
    items: [
      { name: 'Corte Estilizado', price: '$450', description: 'Incluye lavado y peinado.', image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop' },
      { name: 'Tinte Completo', price: '$900+', description: 'Coloración permanente de alta calidad.', image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=2072&auto=format&fit=crop' },
      { name: 'Balayage / Mechas', price: '$1200+', description: 'Técnicas modernas de iluminación.', image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=2072&auto=format&fit=crop' },
      { name: 'Tratamiento Hidratante', price: '$500', description: 'Recupera el brillo y suavidad.', image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2069&auto=format&fit=crop' }
    ]
  },
  {
    category: 'Manos y Pies',
    items: [
      { name: 'Manicure Spa', price: '$350', description: 'Exfoliación, masaje y esmaltado.', image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=2070&auto=format&fit=crop' },
      { name: 'Pedicure Spa', price: '$450', description: 'Cuidado completo para tus pies.', image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=2069&auto=format&fit=crop' },
      { name: 'Gelish', price: '$250', description: 'Esmaltado de larga duración.', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=2069&auto=format&fit=crop' }
    ]
  },
  {
    category: 'Faciales',
    items: [
      { name: 'Limpieza Profunda', price: '$600', description: 'Eliminación de impurezas y mascarilla.', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop' },
      { name: 'Hidratación Gold', price: '$800', description: 'Tratamiento anti-edad con partículas de oro.', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop' }
    ]
  }
];
</script>

<template>
  <main class="min-h-screen pt-24 pb-12 px-6">
    <div class="max-w-6xl mx-auto">
      <h1 class="text-5xl font-serif text-gold text-center mb-4" v-motion-slide-visible-once-bottom>Nuestros Servicios</h1>
      <p class="text-cream-light text-center text-xl mb-16" v-motion-slide-visible-once-bottom :delay="200">
        Experiencias diseñadas para resaltar tu belleza única.
      </p>

      <div class="grid gap-16">
        <section v-for="(category, index) in services" :key="category.category" v-motion-slide-visible-once-bottom :delay="300 + (index * 100)">
          <div class="flex items-center mb-8">
            <h2 class="text-3xl font-serif text-cream border-b-2 border-gold pb-2 pr-6">{{ category.category }}</h2>
            <div class="flex-grow h-px bg-dark-lighter"></div>
          </div>
          
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div 
              v-for="item in category.items" 
              :key="item.name"
              class="bg-dark-card rounded-lg overflow-hidden border border-white/5 hover:border-gold/30 hover:shadow-lg hover:shadow-gold/10 transition duration-300 group"
            >
              <!-- Image Section -->
              <div class="overflow-hidden h-48 w-full cursor-pointer" @click="openModal(item)">
                <img 
                  :src="item.image" 
                  :alt="item.name" 
                  class="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 ease-out"
                />
              </div>

              <!-- Content Section -->
              <div class="p-6">
                <div class="flex justify-between items-baseline mb-2">
                  <h3 class="text-xl font-medium text-gold group-hover:text-gold-light transition">{{ item.name }}</h3>
                  <span class="text-lg font-serif text-white/90">{{ item.price }}</span>
                </div>
                <p class="text-gray-400 text-sm italic">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div class="mt-20 text-center" v-motion-fade-visible>
        <p class="text-cream mb-6 text-lg">¿No encuentras lo que buscas?</p>
        <RouterLink 
          to="/contacto" 
          class="inline-block border border-gold text-gold hover:bg-gold hover:text-dark font-bold py-3 px-8 rounded transition duration-300 uppercase tracking-wider"
        >
          Contáctanos para una cotización
        </RouterLink>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <div 
      v-if="selectedService" 
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      @click="closeModal"
    >
      <div 
        class="relative max-w-4xl w-full max-h-[80vh] flex flex-col justify-center items-center p-4"
        @click.stop
      >
        <!-- Close Button -->
        <button 
          @click="closeModal"
          class="absolute -top-12 right-0 text-white hover:text-gold transition-colors p-2 z-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Image Container -->
        <div class="w-full h-full flex items-center justify-center overflow-hidden rounded-lg border-2 border-gold/20 shadow-2xl bg-black/50">
            <img 
              :src="selectedService.image" 
              :alt="selectedService.name"
              v-motion
              :initial="{ opacity: 0, scale: 0.8 }"
              :enter="{ opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 250, damping: 25 } }"
              class="w-full h-full object-contain"
            />
        </div>
        
        <!-- Optional Caption -->
        <div 
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :enter="{ opacity: 1, y: 0, transition: { delay: 300 } }"
          class="absolute -bottom-16 left-0 right-0 text-center pointer-events-none"
        >
          <span class="inline-block bg-black/60 text-white px-6 py-2 rounded-full backdrop-blur-md border border-white/10 text-lg font-serif">
            {{ selectedService.name }}
          </span>
        </div>
      </div>
    </div>
  </main>
</template>
