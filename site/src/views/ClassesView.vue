<script setup>
import PageHero from '../components/PageHero.vue'
import EntryGrid from '../components/EntryGrid.vue'
import { classes } from '../data/gameData'
</script>

<template>
  <div>
    <PageHero eyebrow="Compêndio" title="Classes" description="O papel do seu personagem no grupo começa aqui. Cada classe oferece uma identidade mecânica e narrativa própria." />
    <EntryGrid :entries="classes" />
  </div>
</template>
