<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)

const links = [
  { to: '/', label: 'Início' },
  { to: '/classes', label: 'Classes' },
  { to: '/especies', label: 'Espécies' },
  { to: '/caminhos', label: 'Caminhos' },
  { to: '/talentos', label: 'Talentos' },
  { to: '/defeitos', label: 'Defeitos' },
  { to: '/equipamentos', label: 'Equipamentos' },
  { to: '/itens', label: 'Itens' },
  { to: '/ficha', label: 'Ficha' },
  { to: '/guia', label: 'Guia' },
]
</script>

<template>
  <header class="site-header">
    <RouterLink to="/" class="brand" @click="menuOpen = false">
      <span class="brand-rune">N20</span>
      <span>
        <strong>NEOD20</strong>
        <small>Crônicas de Aethermoor</small>
      </span>
    </RouterLink>

    <button class="menu-toggle" type="button" @click="menuOpen = !menuOpen" aria-label="Abrir menu">
      ☰
    </button>

    <nav :class="['main-nav', { open: menuOpen }]">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to" @click="menuOpen = false">
        {{ link.label }}
      </RouterLink>
    </nav>
  </header>
</template>
