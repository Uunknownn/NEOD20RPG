<script setup>
defineProps({
  entries: { type: Array, required: true },
})
</script>

<template>
  <section class="entry-grid">
    <article v-for="entry in entries" :key="entry.name" class="entry-card">
      <div class="entry-heading">
        <h2>{{ entry.name }}</h2>
        <span v-if="entry.badge" class="badge">{{ entry.badge }}</span>
      </div>
      <p>{{ entry.summary }}</p>
      <p class="entry-detail">{{ entry.detail }}</p>
      <div v-if="entry.tags" class="tag-row">
        <span v-for="tag in entry.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </article>
  </section>
</template>
