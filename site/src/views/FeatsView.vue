<script setup>
import PageHero from '../components/PageHero.vue'
import EntryGrid from '../components/EntryGrid.vue'
import { feats } from '../data/gameData'
</script>

<template>
  <div>
    <PageHero eyebrow="Habilidades especiais" title="Talentos" description="Talentos são marcas de treinamento e experiência. Eles dão ao personagem ferramentas para resolver problemas de maneiras próprias." />
    <EntryGrid :entries="feats" />
  </div>
</template>
