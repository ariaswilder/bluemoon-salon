<script setup lang="ts">
import { useHead } from '@unhead/vue';

useHead({
  title: 'Reservas | Salon Belleza BlueMoon',
  meta: [
    {
      name: 'description',
      content: 'Agenda tu cita en BlueMoon salón de belleza fácilmente a través de WhatsApp. Atención personalizada y sin esperas.'
    }
  ]
});

// Número de WhatsApp (Reemplazar con el real si el usuario lo provee, por ahora placeholder genérico o uno de ejemplo)
const whatsappNumber = '573001234567'; // Placeholder
const whatsappMessage = 'Hola%20BlueMoon,%20quiero%20agendar%20una%20cita';
const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

</script>

<template>
  <main class="min-h-screen bg-neutral-950 pt-20 pb-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative overflow-hidden">
    
    <!-- Background Decor (Optional Subtle Glow) -->
    <div class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div class="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gold/5 blur-[120px]"></div>
        <div class="absolute bottom-0 right-0 w-[40%] h-[40%] rounded-full bg-gold/5 blur-[100px]"></div>
    </div>

    <div 
      v-motion
      :initial="{ opacity: 0, y: 50 }"
      :enter="{ opacity: 1, y: 0, transition: { duration: 800, ease: 'easeOut' } }"
      class="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center"
    >
      
      <!-- Left Column: Information -->
      <div class="text-center lg:text-left space-y-8">
        <div>
           <h1 class="text-4xl md:text-5xl lg:text-6xl font-serif text-cream mb-4">
             Reserva tu <span class="text-gold italic">Cita</span>
           </h1>
           <p class="text-cream-light text-lg font-light leading-relaxed max-w-lg mx-auto lg:mx-0">
             Para ofrecerte una experiencia personalizada y sin esperas, gestionamos nuestra agenda directamente por WhatsApp.
           </p>
        </div>

        <!-- Hours -->
        <div class="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 inline-block w-full max-w-md">
           <h3 class="text-gold font-serif text-xl mb-4 border-b border-white/10 pb-2">Horarios de Atención</h3>
           <ul class="space-y-3 text-cream-light font-light text-sm md:text-base">
              <li class="flex justify-between">
                <span>Lunes - Viernes</span>
                <span class="font-medium text-cream">9:00 AM - 7:00 PM</span>
              </li>
              <li class="flex justify-between">
                <span>Sábados</span>
                <span class="font-medium text-cream">9:00 AM - 6:00 PM</span>
              </li>
              <li class="flex justify-between">
                <span>Domingos</span>
                <span class="text-gold/80 italic">Cerrado</span>
              </li>
           </ul>
        </div>
        
        <!-- Map Link -->
        <!-- Interactive Map -->

      </div>

      <!-- Right Column: Call to Action Card -->
      <div 
        v-motion
        :initial="{ opacity: 0, x: 50 }"
        :enter="{ opacity: 1, x: 0, transition: { duration: 800, delay: 200, ease: 'easeOut' } }"
        class="flex justify-center lg:justify-end"
      >
        <div class="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-gold/20 p-8 md:p-10 rounded-2xl shadow-2xl shadow-gold/5 max-w-sm w-full text-center relative group hover:border-gold/40 transition-colors duration-500">
            <!-- Decorative Icon -->
            <div class="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold/20 transition-colors duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-gold">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                </svg>
            </div>

            <h2 class="text-2xl font-serif text-cream mb-2">Agenda Ahora</h2>
            <p class="text-cream-light/70 text-sm mb-8">Un solo clic para conectar con nuestra recepción.</p>
            
            <a 
              :href="whatsappLink" 
              target="_blank" 
              rel="noopener noreferrer"
              class="block w-full py-4 px-6 bg-gradient-to-r from-gold dark:from-yellow-600 to-yellow-500 hover:to-gold text-dark font-bold text-lg uppercase tracking-wide rounded-lg shadow-lg shadow-gold/20 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3"
            >
                <!-- WhatsApp Icon (Official SimpleIcons Path) -->
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <!-- Green Background Circle -->
                    <circle cx="12" cy="12" r="12" fill="#25D366"/>
                    <!-- SimpleIcons Path (White) - Scaled to fit in circle -->
                    <g transform="scale(0.6) translate(8, 8)">
                       <path fill="#FFFFFF" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                    </g>
                </svg>
                Agendar por WhatsApp
            </a>
            
            <p class="mt-4 text-xs text-cream-light/40 font-light">
                O contáctanos manualmente al: <span class="text-gold/80 hover:text-gold transition-colors select-all">{{ whatsappNumber }}</span>
            </p>
        </div>
      </div>

    </div>
  </main>
</template>
