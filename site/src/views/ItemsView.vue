<script setup>
import PageHero from '../components/PageHero.vue'
import EntryGrid from '../components/EntryGrid.vue'
import { items } from '../data/gameData'
</script>

<template>
  <div>
    <PageHero eyebrow="Relíquias e maravilhas" title="Itens" description="Objetos mágicos raros, poções e relíquias que carregam histórias — e às vezes maldições." />
    <EntryGrid :entries="items" />
  </div>
</template>
