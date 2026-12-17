<script setup>
import PageHero from '../components/PageHero.vue'
import EntryGrid from '../components/EntryGrid.vue'
import { equipment } from '../data/gameData'
</script>

<template>
  <div>
    <PageHero eyebrow="Mercado e arsenal" title="Equipamentos" description="Armas, armaduras e ferramentas essenciais para sobreviver às estradas e masmorras de Aethermoor." />
    <EntryGrid :entries="equipment" />
  </div>
</template>
