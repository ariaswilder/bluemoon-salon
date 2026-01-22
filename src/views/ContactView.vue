<script setup lang="ts">
import { ref } from 'vue';

const form = ref({
  name: '',
  email: '',
  message: ''
});

const submitForm = () => {
  // Form submission logic - In production, this would send to a backend API
  alert('Gracias por contactarnos. Te responderemos pronto.');
  form.value = { name: '', email: '', message: '' };
};
</script>

<template>
  <main class="min-h-screen pt-24 pb-12 px-6">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-5xl font-serif text-gold text-center mb-4" v-motion-slide-visible-once-bottom>Contáctanos</h1>
      <p class="text-cream-light text-center text-xl mb-12" v-motion-slide-visible-once-bottom :delay="200">
        Estamos aquí para atenderte. Reserva tu cita o haznos una consulta.
      </p>

      <div class="grid md:grid-cols-2 gap-12">
        <!-- Contact Info -->
        <div class="space-y-8" v-motion-slide-visible-once-left :delay="300">
          <div class="bg-dark-card p-8 rounded-lg border border-gold/20 shadow-lg">
            <h3 class="text-2xl font-serif text-gold mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                Ubicación
            </h3>
            <p class="text-cream-light mb-4">Cl. 53 #49-91, La Candelaria, Medellín</p>
          </div>

          <div class="bg-dark-card p-8 rounded-lg border border-gold/20 shadow-lg">
            <h3 class="text-2xl font-serif text-gold mb-4">Horario</h3>
            <ul class="text-cream-light space-y-2">
              <li class="flex justify-between"><span>Lun - Vie:</span> <span>9:00 AM - 8:00 PM</span></li>
              <li class="flex justify-between"><span>Sábados:</span> <span>10:00 AM - 6:00 PM</span></li>
              <li class="flex justify-between"><span>Domingos:</span> <span class="text-gold-light">Cerrado</span></li>
            </ul>
          </div>
          
          <div class="bg-dark-card p-8 rounded-lg border border-gold/20 shadow-lg">
             <h3 class="text-2xl font-serif text-gold mb-4">Contacto Directo</h3>
             <p class="text-cream-light mb-2"><span class="text-gold">Tel:</span> (555) 123-4567</p>
             <p class="text-cream-light"><span class="text-gold">Email:</span> citas@bluemoon.com</p>
          </div>
        </div>

        <!-- Contact Form -->
        <form @submit.prevent="submitForm" class="bg-dark-card p-8 rounded-lg border border-gold/20 shadow-lg space-y-6" v-motion-slide-visible-once-right :delay="300">
          <div>
            <label for="name" class="block text-gold mb-2 font-serif">Nombre</label>
            <input 
              type="text" 
              id="name" 
              v-model="form.name"
              class="w-full bg-dark-lighter border border-gold/30 rounded p-3 text-cream focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition"
              required
            >
          </div>
          
          <div>
            <label for="email" class="block text-gold mb-2 font-serif">Email</label>
            <input 
              type="email" 
              id="email" 
              v-model="form.email"
              class="w-full bg-dark-lighter border border-gold/30 rounded p-3 text-cream focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition"
              required
            >
          </div>
          
          <div>
            <label for="message" class="block text-gold mb-2 font-serif">Mensaje</label>
            <textarea 
              id="message" 
              v-model="form.message"
              rows="4"
              class="w-full bg-dark-lighter border border-gold/30 rounded p-3 text-cream focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition resize-none"
              required
            ></textarea>
          </div>

          <button 
            type="submit" 
            class="w-full bg-gold hover:bg-gold-light text-dark font-bold py-3 px-6 rounded transition duration-300 transform hover:-translate-y-1"
          >
            Enviar Mensaje
          </button>
        </form>
      </div>
      
      <!-- Full Width Map Section -->
      <div class="mt-16 w-full rounded-xl overflow-hidden border border-amber-500/30 shadow-2xl group" v-motion-slide-visible-once-bottom :delay="400">
            <iframe 
                class="w-full h-[400px] grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                frameborder="0" 
                scrolling="no" 
                marginheight="0" 
                marginwidth="0" 
                src="https://maps.google.com/maps?q=Cl.+53+%2349-91,+La+Candelaria,+Medell%C3%ADn,+La+Candelaria,+Medell%C3%ADn,+Antioquia,+Colombia&t=&z=15&ie=UTF8&iwloc=&output=embed"
                title="Ubicación Salon Belleza BlueMoon"
                loading="lazy"
            ></iframe>
      </div>
    </div>
  </main>
</template>
