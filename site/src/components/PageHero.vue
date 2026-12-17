<script setup>
defineProps({
  eyebrow: { type: String, default: 'Compêndio' },
  title: { type: String, required: true },
  description: { type: String, required: true },
})
</script>

<template>
  <section class="page-hero">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h1>{{ title }}</h1>
    <p class="hero-description">{{ description }}</p>
    <slot />
  </section>
</template>
