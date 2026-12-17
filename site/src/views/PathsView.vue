<script setup>
import PageHero from '../components/PageHero.vue'
import EntryGrid from '../components/EntryGrid.vue'
import { paths } from '../data/gameData'
</script>

<template>
  <div>
    <PageHero eyebrow="Especializações" title="Caminhos" description="Os caminhos aprofundam a fantasia de cada classe e revelam a vocação única do seu personagem." />
    <EntryGrid :entries="paths" />
  </div>
</template>
