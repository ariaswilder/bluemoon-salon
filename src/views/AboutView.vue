<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

// --- State ---
const isMobile = ref(false);
const imageVisible = ref(false);
const imageRef = ref<HTMLElement | null>(null);

// --- Carousel State ---
const trackRef = ref<HTMLElement | null>(null);
const offset = ref(0);
const isDragging = ref(false);
const startX = ref(0);
const startOffset = ref(0);
const autoPlaySpeed = 0.5;
let animationFrameId: number;
let resumeTimeout: any;

// --- Data: Testimonials ---
const testimonials = [
  {
    name: "Elena R.",
    initial: "E",
    text: "Jamás había visto una técnica tan perfecta como la de Mónica. Mis uñas son pequeñas obras de arte que duran semanas impecables.",
    tag: "Cliente Verificado"
  },
  {
    name: "Carlos M.",
    initial: "C",
    text: "La gestión de William es impecable. Aquí valoran tu tiempo real, con una puntualidad británica y esa calidez latina única.",
    tag: "Miembro BlueMoon"
  },
  {
    name: "Valentina S.",
    initial: "V",
    text: "Lograron el rubio exacto que soñaba sin dañar ni un poco mi cabello. Los coloristas aquí son verdaderos alquimistas.",
    tag: "Cliente Verificado"
  },
  {
    name: "Isabella G.",
    initial: "I",
    text: "El corte tiene un movimiento increíble. Entendieron mis facciones a la perfección y me asesoraron como nadie.",
    tag: "Miembro BlueMoon"
  },
  {
    name: "Patricia L.",
    initial: "P",
    text: "Cada tratamiento facial es un ritual sagrado. El detalle y la delicadeza de las esteticistas es puro lujo para la piel.",
    tag: "Cliente Verificado"
  }
];

// --- Methods: Carousel ---
const startAutoPlay = () => {
  const animate = () => {
    if (!isDragging.value) {
      offset.value -= autoPlaySpeed;
      
      const setWidth = trackRef.value?.scrollWidth ? trackRef.value.scrollWidth / 2 : 0;
      if (setWidth && Math.abs(offset.value) >= setWidth) {
        offset.value = 0;
      }
    }
    animationFrameId = requestAnimationFrame(animate);
  };
  cancelAnimationFrame(animationFrameId);
  animate();
};

const stopAutoPlay = () => {
  cancelAnimationFrame(animationFrameId);
};

const handleStart = (e: MouseEvent | TouchEvent) => {
  isDragging.value = true;
  stopAutoPlay();
  clearTimeout(resumeTimeout);
  
  const clientX = e instanceof MouseEvent ? e.clientX : e.touches[0].clientX;
  startX.value = clientX;
  startOffset.value = offset.value;
};

const handleMove = (e: MouseEvent | TouchEvent) => {
  if (!isDragging.value) return;
  
  const clientX = e instanceof MouseEvent ? e.clientX : e.touches[0].clientX;
  const delta = clientX - startX.value;
  offset.value = startOffset.value + delta;
};

const handleEnd = () => {
  isDragging.value = false;
  
  resumeTimeout = setTimeout(() => {
    startAutoPlay();
  }, 5000);
};

// --- Lifecycle ---
const checkMobile = () => {
  isMobile.value = window.innerWidth < 768;
};

onMounted(() => {
  checkMobile();
  window.addEventListener('resize', checkMobile);

  // Intersection Observer Avanzado para Móvil
  if (imageRef.value) {
    const observer = new IntersectionObserver(([entry]) => {
      // Activar solo si está en el rango visible definido por rootMargin y threshold
      imageVisible.value = entry.isIntersecting;
    }, { 
      threshold: 0.5, // 50% debe ser visible
      rootMargin: '-10% 0px -10% 0px' // Reduce el área activa para centrar el efecto
    });
    
    observer.observe(imageRef.value);
  }

  startAutoPlay();
});

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile);
  cancelAnimationFrame(animationFrameId);
  clearTimeout(resumeTimeout);
});
</script>

<template>
  <main class="min-h-screen pt-24 pb-12 bg-dark">
    <!-- Section: Narrativa e Historia -->
    <section class="relative z-10 overflow-hidden pb-12">
      <!-- Background Decorations -->
      <div class="absolute top-1/2 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-6 py-12">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <!-- Columna Imagen Controlada -->
          <div 
            v-motion
            :initial="{ opacity: 0, x: -50 }"
            :visible="{ opacity: 1, x: 0, transition: { duration: 800 } }"
            class="relative"
          >
            <div class="absolute inset-0 bg-gold/10 transform translate-x-4 translate-y-4 rounded-lg mix-blend-overlay"></div>
            <img 
              ref="imageRef"
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=2070&auto=format&fit=crop" 
              alt="Mónica y William - Equipo Fundador"
              class="relative rounded-lg shadow-2xl w-full h-[600px] object-cover grayscale-image"
              :class="{ 'is-colored': isMobile && imageVisible }"
            />
          </div>

          <!-- Columna Texto -->
          <div 
            v-motion
            :initial="{ opacity: 0, x: 50 }"
            :enter="{ opacity: 1, x: 0, transition: { duration: 800, delay: 200 } }"
            class="text-left"
          >
            <span class="text-gold font-bold uppercase tracking-widest text-sm block mb-4">Sobre Nosotros</span>
            <h1 class="text-4xl md:text-6xl font-serif text-cream mb-8 leading-tight">
              Excelencia y Pasión <br/><span class="text-gold italic">desde 2015</span>
            </h1>
            
            <p class="text-cream-light text-lg leading-relaxed font-light mb-6">
              <span class="text-gold font-serif text-xl">BlueMoon</span> surgió de la visión emprendedora de <strong class="text-white font-medium">William Arias</strong> y su esposa <strong class="text-white font-medium">Mónica Escobar</strong>, una manicurista de trayectoria destacada. Lo que comenzó como un proyecto familiar con un equipo de solo dos colaboradores, se cimentó sobre una base de excelencia y compromiso absoluto.
            </p>
            
            <p class="text-cream-light text-lg leading-relaxed font-light mb-8">
              Hoy, esa visión ha evolucionado hasta consolidar un equipo de 6 profesionales especializados, donde la gestión estratégica de William y la maestría técnica de Mónica garantizan una experiencia de lujo en cada visita.
            </p>

            <p class="text-cream-light text-lg leading-relaxed font-light mb-6">
              Juntos, han construido un camino basado en la perseverancia y la innovación. Lo que comenzó como una idea entre dos personas con grandes metas, se ha transformado hoy en una realidad sólida que busca dejar una huella positiva en cada uno de nuestros clientes.
            </p>

            <p class="text-cream-light text-lg leading-relaxed font-light mb-8">
              En <span class="text-gold">Blue Moon</span>, creemos que el éxito se construye con integridad y trabajo en equipo. William y Mónica siguen liderando este proyecto con la misma ilusión del primer día, asegurándose de que la esencia de "Nosotros" —nuestra dedicación, nuestra historia y nuestros valores— se reflejen en cada cliente satisfecho.
            </p>

            <blockquote class="border-l-4 border-gold pl-8 py-4 my-10 italic text-2xl font-serif text-cream/90 bg-white/5 pr-6 rounded-r-lg shadow-lg backdrop-blur-sm">
              "Nuestra evolución refleja el compromiso inquebrantable con cada cliente que confía en nuestras manos."
            </blockquote>
            
            <div class="flex gap-8 mt-8 border-t border-white/10 pt-8">
               <div class="text-center">
                  <span class="block text-5xl font-serif text-gold font-bold">6</span>
                  <span class="text-xs uppercase tracking-wider text-cream-light font-bold mt-2 block">Especialistas<br>a tu servicio</span>
               </div>
               <div class="w-px bg-white/20 h-16 self-center"></div>
               <div class="text-center">
                  <span class="block text-5xl font-serif text-gold font-bold">10+</span>
                  <span class="text-xs uppercase tracking-wider text-cream-light font-bold mt-2 block">Años de<br>Experiencia</span>
               </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    <!-- Section: Testimonios (Carrusel Híbrido) -->
    <section class="relative z-10 overflow-hidden">
      <div class="absolute inset-0 bg-gold/5 blur-3xl pointer-events-none"></div>
      
      <div class="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 class="text-4xl md:text-5xl font-serif text-gold mb-4" v-motion-fade-visible>Experiencias BlueMoon</h2>
        <div class="w-24 h-1 bg-gold mx-auto rounded-full opacity-50"></div>
      </div>
        
      <div 
        class="relative w-full overflow-hidden cursor-grab active:cursor-grabbing"
        @mousedown="handleStart"
        @mousemove="handleMove"
        @mouseup="handleEnd"
        @mouseleave="handleEnd"
        @touchstart="handleStart"
        @touchmove="handleMove"
        @touchend="handleEnd"
      >
        <div class="absolute left-0 top-0 bottom-0 w-24 z-20 bg-gradient-to-r from-dark to-transparent pointer-events-none"></div>
        <div class="absolute right-0 top-0 bottom-0 w-24 z-20 bg-gradient-to-l from-dark to-transparent pointer-events-none"></div>

        <div 
          ref="trackRef"
          class="flex items-stretch gap-8 px-4"
          :style="{ transform: `translateX(${offset}px)`, transition: isDragging ? 'none' : 'transform 0.1s linear' }"
        >
          <!-- Loop 1 -->
          <div 
            v-for="(testimonial, index) in testimonials" 
            :key="'a-'+index"
            class="inline-block w-[350px] md:w-[400px] bg-white/5 backdrop-blur-md border border-gold/20 rounded-xl p-8 shadow-lg transition-transform duration-300 hover:scale-105 hover:border-gold/60 hover:shadow-gold/10 whitespace-normal flex-shrink-0 select-none"
          >
            <div class="flex flex-col h-full justify-between pointer-events-none">
              <div>
                <div class="text-gold text-4xl font-serif leading-none mb-4">"</div>
                <p class="text-cream-light italic text-lg leading-relaxed mb-6">
                  {{ testimonial.text }}
                </p>
              </div>
              <div class="flex items-center gap-4 border-t border-white/10 pt-4 mt-auto">
                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 flex items-center justify-center text-gold font-bold font-serif text-xl border border-gold/30">
                  {{ testimonial.initial }}
                </div>
                <div>
                  <h4 class="text-white font-bold text-base">{{ testimonial.name }}</h4>
                  <span class="text-[10px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1">
                    <span class="w-1 h-1 rounded-full bg-gold inline-block"></span>
                    {{ testimonial.tag }}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Loop 2 -->
          <div 
            v-for="(testimonial, index) in testimonials" 
            :key="'b-'+index"
            class="inline-block w-[350px] md:w-[400px] bg-white/5 backdrop-blur-md border border-gold/20 rounded-xl p-8 shadow-lg transition-transform duration-300 hover:scale-105 hover:border-gold/60 hover:shadow-gold/10 whitespace-normal flex-shrink-0 select-none"
          >
            <div class="flex flex-col h-full justify-between pointer-events-none">
              <div>
                <div class="text-gold text-4xl font-serif leading-none mb-4">"</div>
                <p class="text-cream-light italic text-lg leading-relaxed mb-6">
                  {{ testimonial.text }}
                </p>
              </div>
              <div class="flex items-center gap-4 border-t border-white/10 pt-4 mt-auto">
                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 flex items-center justify-center text-gold font-bold font-serif text-xl border border-gold/30">
                  {{ testimonial.initial }}
                </div>
                <div>
                  <h4 class="text-white font-bold text-base">{{ testimonial.name }}</h4>
                  <span class="text-[10px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1">
                    <span class="w-1 h-1 rounded-full bg-gold inline-block"></span>
                    {{ testimonial.tag }}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
/* Image Behavior Styles */
.grayscale-image {
  filter: grayscale(100%);
  transition: filter 0.5s ease;
}

/* Desktop Hover */
@media (min-width: 768px) {
  .grayscale-image:hover {
    filter: grayscale(0%);
  }
}

/* Mobile Active Class */
.is-colored {
  filter: grayscale(0%) !important;
}
</style>
