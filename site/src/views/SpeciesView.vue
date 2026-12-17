<script setup>
import PageHero from '../components/PageHero.vue'
import EntryGrid from '../components/EntryGrid.vue'
import { species } from '../data/gameData'
</script>

<template>
  <div>
    <PageHero eyebrow="Povos de Aethermoor" title="Espécies" description="Herança, cultura e traços físicos moldam o ponto de partida do seu herói — mas nunca o limite da história." />
    <EntryGrid :entries="species" />
  </div>
</template>
