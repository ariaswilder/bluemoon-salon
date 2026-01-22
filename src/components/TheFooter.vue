<script setup lang="ts">
// Footer Component Logic
</script>

<template>
  <footer class="footer-gradient-refined pt-16 pb-8 relative overflow-hidden">
    <!-- Decorative Glow -->
    <div class="absolute top-0 left-1/2 w-full h-1 bg-gradient-to-r from-transparent via-black/20 to-transparent transform -translate-x-1/2"></div>

    <div class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
        
        <!-- Brand & Social -->
        <div class="flex flex-col items-center md:items-start">
          <h3 class="text-3xl font-serif text-black mb-6 tracking-wide font-bold">BlueMoon</h3>
          <p class="text-dark-secondary text-sm max-w-xs mb-6 font-normal leading-relaxed">
            Elevando la belleza a un arte. Experiencias de lujo diseñadas para resaltar tu esencia única.
          </p>
          <div class="flex gap-6 mb-6">
            <!-- Instagram Icon (SimpleIcons Path with Official Gradient) -->
            <a href="https://instagram.com" target="_blank" class="transition-transform duration-300 hover:scale-110 hover:drop-shadow-lg" title="Síguenos en Instagram">
              <svg role="img" viewBox="0 0 24 24" width="40" height="40" xmlns="http://www.w3.org/2000/svg">
                <defs>
                   <linearGradient id="ig-grad-simple" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#f09433" />
                    <stop offset="25%" stop-color="#e6683c" />
                    <stop offset="50%" stop-color="#dc2743" />
                    <stop offset="75%" stop-color="#cc2366" />
                    <stop offset="100%" stop-color="#bc1888" />
                   </linearGradient>
                </defs>
                <path fill="url(#ig-grad-simple)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            
            <!-- TikTok Icon (SimpleIcons Path with Glitch Effect) -->
            <a href="https://tiktok.com" target="_blank" class="transition-transform duration-300 hover:scale-110 hover:drop-shadow-lg" title="Síguenos en TikTok">
               <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none">
                 <!-- Black Background Circle -->
                 <circle cx="12" cy="12" r="12" fill="#000000"/>
                 <!-- Glitch Layer 1 (Cyan) -->
                 <g transform="scale(0.6) translate(7.5, 7.5)">
                     <path fill="#25F4EE" style="mix-blend-mode: screen; opacity: 0.8" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.65-1.55-1.09-.01 2.52.01 5.01-.08 7.53-.29 3.05-2.9 5.82-5.96 5.86-3.27.02-6.14-2.28-6.66-5.46-.57-3.47 2.05-6.85 5.76-7.05v4.18c-1.39.06-2.58 1.35-2.38 2.75.22 1.23 1.34 2.11 2.58 2.01 1.25-.09 2.19-1.18 2.16-2.42-.03-3.95-.01-7.9-.01-11.85-1.3-.01-2.61 0-3.91 0 .04-2.53.04-2.53 4.35-2.54z"/>
                 </g>
                 <!-- Glitch Layer 2 (Red) -->
                 <g transform="scale(0.6) translate(8.5, 8.5)">
                     <path fill="#FE2C55" style="mix-blend-mode: screen; opacity: 0.8" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.65-1.55-1.09-.01 2.52.01 5.01-.08 7.53-.29 3.05-2.9 5.82-5.96 5.86-3.27.02-6.14-2.28-6.66-5.46-.57-3.47 2.05-6.85 5.76-7.05v4.18c-1.39.06-2.58 1.35-2.38 2.75.22 1.23 1.34 2.11 2.58 2.01 1.25-.09 2.19-1.18 2.16-2.42-.03-3.95-.01-7.9-.01-11.85-1.3-.01-2.61 0-3.91 0 .04-2.53.04-2.53 4.35-2.54z"/>
                 </g>
                 <!-- Main Layer (White) -->
                 <g transform="scale(0.6) translate(8, 8)">
                    <path fill="#FFFFFF" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.65-1.55-1.09-.01 2.52.01 5.01-.08 7.53-.29 3.05-2.9 5.82-5.96 5.86-3.27.02-6.14-2.28-6.66-5.46-.57-3.47 2.05-6.85 5.76-7.05v4.18c-1.39.06-2.58 1.35-2.38 2.75.22 1.23 1.34 2.11 2.58 2.01 1.25-.09 2.19-1.18 2.16-2.42-.03-3.95-.01-7.9-.01-11.85-1.3-.01-2.61 0-3.91 0 .04-2.53.04-2.53 4.35-2.54z"/>
                 </g>
               </svg>
            </a>
            
            <!-- WhatsApp Icon (Official SimpleIcons Path) -->
            <a href="https://wa.me/573001234567" target="_blank" class="transition-transform duration-300 hover:scale-110 hover:drop-shadow-lg" title="Chatea con nosotros">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none">
                 <!-- Green Background Circle -->
                 <circle cx="12" cy="12" r="12" fill="#25D366"/>
                 <!-- SimpleIcons Path (White) - Scaled to fit in circle -->
                 <g transform="scale(0.6) translate(8, 8)">
                   <path fill="#FFFFFF" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                   </g>
                 </svg>
            </a>
          </div>
        </div>

        <!-- Quick Info 1: Location -->
        <div class="flex flex-col items-center md:items-start">
          <h4 class="text-black font-serif uppercase tracking-widest text-sm mb-6 border-b-2 border-black/30 pb-2 inline-flex items-center gap-2 font-bold">
            <!-- Location Icon -->
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
            Ubicación
          </h4>
          <p class="text-dark-secondary font-normal mb-2">Calle 10 # 40-32</p>
          <p class="text-dark-secondary font-normal mb-4">Medellín, Poblado</p>
        </div>

        <!-- Quick Info 2: Hours -->
        <div class="flex flex-col items-center md:items-start">
          <h4 class="text-black font-serif uppercase tracking-widest text-sm mb-6 border-b-2 border-black/30 pb-2 inline-block font-bold">Horarios</h4>
          <ul class="text-dark-secondary font-normal space-y-2">
            <li class="flex justify-between w-48 md:w-auto gap-8">
              <span>Lun - Vie</span>
              <span class="font-medium">9:00 AM - 7:00 PM</span>
            </li>
            <li class="flex justify-between w-48 md:w-auto gap-8">
              <span>Sábados</span>
              <span class="font-medium">9:00 AM - 6:00 PM</span>
            </li>
            <li class="flex justify-between w-48 md:w-auto gap-8">
              <span>Domingos</span>
              <span class="opacity-60">Cerrado</span>
            </li>
          </ul>
        </div>

      </div>

      <!-- Copyright -->
      <div class="border-t border-divider pt-8 mt-8 text-center">
        <p class="text-dark-secondary text-xs font-normal tracking-wide opacity-70">
          © {{ new Date().getFullYear() }} BlueMoon Salon. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Refined Gradient Background - Gold to Deep Black */
.footer-gradient-refined {
  background: linear-gradient(to bottom, #D4AF37 0%, #8B732A 60%, #1A1A1A 100%);
}

/* Pure Black for Titles */
.text-black {
  color: #000000;
}

/* Dark Secondary for Body Text - Changed to White */
.text-dark-secondary {
  color: #FFFFFF;
}

/* Subtle Divider Line */
.border-divider {
  border-color: rgba(255, 255, 255, 0.2);
}

/* Social Icon Styling */
.social-icon-black {
  display: inline-block;
  cursor: pointer;
}
</style>
