<script setup>
import PageHero from '../components/PageHero.vue'
import EntryGrid from '../components/EntryGrid.vue'
import { flaws } from '../data/gameData'
</script>

<template>
  <div>
    <PageHero eyebrow="O preço da aventura" title="Defeitos" description="Nenhum herói é perfeito. Defeitos criam complicações, mas também momentos de interpretação e crescimento." />
    <EntryGrid :entries="flaws" />
  </div>
</template>
