<template>
  <div class="absolute inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
    <svg 
      class="w-full h-full max-w-full" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="stringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#00ffff" />
          <stop offset="100%" stop-color="#8b5cf6" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="glow-intense">
          <feGaussianBlur stdDeviation="15" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Parallax Group -->
      <g :style="{ transform: `translate(${offsetX}px, ${offsetY}px)`, transition: 'transform 0.2s ease-out' }">
        <line 
          v-for="(line, index) in lines" 
          :key="index"
          :x1="line.x1" 
          :y1="line.y1" 
          :x2="line.x2" 
          :y2="line.y2" 
          stroke="url(#stringGrad)" 
          class="transition-all duration-500 pointer-events-none"
          :style="{ 
            strokeWidth: line.active ? '1.5' : '0.5', 
            opacity: line.active ? '0.8' : '0.15',
            filter: line.active ? 'url(#glow)' : 'none'
          }"
        />
      </g>
      
    </svg>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const pointsCount = 72; // Dense geometry
const lines = ref([]);

const offsetX = ref(0);
const offsetY = ref(0);
const activeRadius = ref(200); // Hitbox pixel distance

const generateGeometry = () => {
  const points = [];
  lines.value = [];
  
  const width = window.innerWidth;
  const height = window.innerHeight;
  // Increase hit radius proportional to screen
  activeRadius.value = Math.min(width, height) * 0.2;

  // Dynamic radius based on window config pushing outward
  const radiusX = width / 2 * 1.25; 
  const radiusY = height / 2 * 1.25;
  const centerX = width / 2;
  const centerY = height / 2;
  
  for (let i = 0; i < pointsCount; i++) {
    const angle = (i * 2 * Math.PI) / pointsCount;
    points.push({
      x: centerX + radiusX * Math.cos(angle - Math.PI / 2),
      y: centerY + radiusY * Math.sin(angle - Math.PI / 2)
    });
  }
  
  const multiplier = 29; 
  for (let i = 0; i < pointsCount; i++) {
    const start = points[i];
    const endIdx = (i * multiplier) % pointsCount;
    const end = points[endIdx];
    
    lines.value.push({
      x1: start.x,
      y1: start.y,
      x2: end.x,
      y2: end.y,
      active: false
    });
  }
}

let resizeTimer;
const handleResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(generateGeometry, 150);
};

// Math helper to find distance from a point to a line segment
const pointToLineDistance = (px, py, x1, y1, x2, y2) => {
  const A = px - x1;
  const B = py - y1;
  const C = x2 - x1;
  const D = y2 - y1;

  const dot = A * C + B * D;
  const len_sq = C * C + D * D;
  let param = -1;
  if (len_sq !== 0) {
      param = dot / len_sq;
  }

  let xx, yy;

  if (param < 0) {
    xx = x1;
    yy = y1;
  } else if (param > 1) {
    xx = x2;
    yy = y2;
  } else {
    xx = x1 + param * C;
    yy = y1 + param * D;
  }

  const dx = px - xx;
  const dy = py - yy;
  return Math.sqrt(dx * dx + dy * dy);
};

// Use Request Animation Frame to throttle intense math
let ticking = false;
const handleMouseMove = (e) => {
  const px = e.clientX;
  const py = e.clientY;

  if (!ticking) {
    window.requestAnimationFrame(() => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const centerX = width / 2;
      const centerY = height / 2;
      
      // Calculate parallax offset based on distance from center
      offsetX.value = (px - centerX) * -0.05;
      offsetY.value = (py - centerY) * -0.05;
      
      // Subtract parallax from mouse to compare accurately with original string coordinates
      const targetX = px - offsetX.value;
      const targetY = py - offsetY.value;
      const limit = activeRadius.value;
      
      // Batch updates
      const updatedLines = lines.value.map(line => {
        const dist = pointToLineDistance(targetX, targetY, line.x1, line.y1, line.x2, line.y2);
        return {
           ...line,
           active: dist < limit
        };
      });
      
      lines.value = updatedLines;
      ticking = false;
    });
    ticking = true;
  }
};

const handleMouseLeave = () => {
  offsetX.value = 0;
  offsetY.value = 0;
  lines.value = lines.value.map(line => ({ ...line, active: false }));
};

onMounted(() => {
  generateGeometry();
  // We use global windown listeners since the SVG is pointer-events-none completely!
  window.addEventListener('resize', handleResize);
  window.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseleave', handleMouseLeave);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  window.removeEventListener('mousemove', handleMouseMove);
  document.removeEventListener('mouseleave', handleMouseLeave);
});

</script>
