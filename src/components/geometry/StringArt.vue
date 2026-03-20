<template>
  <div class="string-art-container w-full h-full relative group flex items-center justify-center -translate-y-8" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave">
    <!-- Glow behind the art -->
    <div class="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full scale-75 group-hover:scale-105 group-hover:bg-violet-500/20 transition-all duration-1000"></div>
    
    <svg 
      class="w-full h-full max-w-full drop-shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.02]" 
      viewBox="0 0 400 400" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="stringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3b82f6" />
          <stop offset="100%" stop-color="#8b5cf6" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Base Circle -->
      <circle cx="200" cy="200" r="180" class="stroke-slate-800/50 fill-none" stroke-width="1.5" stroke-dasharray="4 4" />
      
      <!-- Interactive String Lines -->
      <g :style="{ transform: `translate(${offsetX}px, ${offsetY}px)`, transition: 'transform 0.15s cubic-bezier(0.2, 0, 0, 1)' }">
        <line 
          v-for="(line, index) in lines" 
          :key="index"
          :x1="line.x1" 
          :y1="line.y1" 
          :x2="line.x2" 
          :y2="line.y2" 
          stroke="url(#stringGrad)" 
          class="transition-all duration-500"
          :style="{ 
            strokeWidth: line.active ? '1.5' : '0.5', 
            opacity: line.active ? '1' : '0.4',
            filter: line.active ? 'url(#glow)' : 'none'
          }"
        />
      </g>
      
      <!-- Anchor Points -->
      <circle 
        v-for="(point, index) in points" 
        :key="'p'+index"
        :cx="point.x" 
        :cy="point.y" 
        r="2.5" 
        class="fill-slate-600 transition-colors duration-300"
        :class="{ 'fill-blue-400': isPointActive(index) }"
      />
    </svg>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const pointsCount = 48;
const radius = 170;
const center = 200;
const points = ref([]);
const lines = ref([]);

const offsetX = ref(0);
const offsetY = ref(0);
const activeIndex = ref(-1);

onMounted(() => {
  // Generate points on the circle circumference
  for (let i = 0; i < pointsCount; i++) {
    const angle = (i * 2 * Math.PI) / pointsCount;
    // adding a slight rotation offset (-Math.PI / 2) to start at top
    points.value.push({
      x: center + radius * Math.cos(angle - Math.PI / 2),
      y: center + radius * Math.sin(angle - Math.PI / 2),
      angle
    });
  }
  
  // Create geometric patterns (multiplying paths)
  const multiplier = 21; 
  for (let i = 0; i < pointsCount; i++) {
    const start = points.value[i];
    const endIdx = (i * multiplier) % pointsCount;
    const end = points.value[endIdx];
    
    lines.value.push({
      x1: start.x,
      y1: start.y,
      x2: end.x,
      y2: end.y,
      startIndex: i,
      endIndex: endIdx,
      active: false
    });
  }
});

const handleMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;
  
  // Parallax effect logic
  offsetX.value = x * -0.05;
  offsetY.value = y * -0.05;
  
  // Calculate polar coordinates for interactive highlight
  let angle = Math.atan2(y, x) + Math.PI / 2;
  if (angle < 0) angle += 2 * Math.PI;
  
  // Map angle to a point index
  const hoveredIndex = Math.floor((angle / (2 * Math.PI)) * pointsCount) % pointsCount;
  activeIndex.value = hoveredIndex;
  
  lines.value.forEach(line => {
    // Math logic to highlight neighboring strings of the hovered region
    const distToStart = Math.min(
      Math.abs(line.startIndex - hoveredIndex),
      pointsCount - Math.abs(line.startIndex - hoveredIndex)
    );
    const distToEnd = Math.min(
      Math.abs(line.endIndex - hoveredIndex),
      pointsCount - Math.abs(line.endIndex - hoveredIndex)
    );
    
    line.active = distToStart < 4 || distToEnd < 4;
  });
};

const handleMouseLeave = () => {
  offsetX.value = 0;
  offsetY.value = 0;
  activeIndex.value = -1;
  lines.value.forEach(line => line.active = false);
};

const isPointActive = (index) => {
  if (activeIndex.value === -1) return false;
  const dist = Math.min(
    Math.abs(index - activeIndex.value),
    pointsCount - Math.abs(index - activeIndex.value)
  );
  return dist < 4;
};
</script>
