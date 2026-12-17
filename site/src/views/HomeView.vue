<script setup>
const pillars = [
  { title: 'D20 e consequências', text: 'Toda ação importante é resolvida por um d20, modificadores e pelas escolhas que a mesa construiu.' },
  { title: 'Fantasia com identidade', text: 'Reinos, ruínas e criaturas próprias convivem com a estrutura familiar de Dungeons & Dragons.' },
  { title: 'Heróis imperfeitos', text: 'Talentos e defeitos tornam cada personagem memorável antes mesmo do primeiro combate.' },
]

const quickLinks = [
  { to: '/classes', label: 'Escolha sua classe' },
  { to: '/especies', label: 'Descubra sua espécie' },
  { to: '/ficha', label: 'Abra a ficha do jogador' },
  { to: '/guia', label: 'Leia o guia do jogo' },
]
</script>

<template>
  <div>
    <section class="home-hero">
      <div class="home-copy">
        <p class="eyebrow">Sistema homebrew • Fantasia medieval</p>
        <h1>As crônicas de <span>Aethermoor</span> começam na sua mesa.</h1>
        <p>
          NEOD20 é um RPG de mesa inspirado em Dungeons & Dragons, feito para aventuras de espada,
          magia e escolhas difíceis. Reúna seus aliados, role o d20 e descubra o que vive além da próxima colina.
        </p>
        <div class="hero-actions">
          <RouterLink to="/guia" class="button primary">Começar pelo guia</RouterLink>
          <RouterLink to="/ficha" class="button ghost">Criar personagem</RouterLink>
        </div>
      </div>
      <div class="hero-emblem" aria-hidden="true">
        <div class="emblem-ring">
          <span>NEOD</span>
          <strong>20</strong>
          <small>Role o destino</small>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="section-heading">
        <p class="eyebrow">Os pilares do sistema</p>
        <h2>Uma base simples para histórias grandiosas</h2>
      </div>
      <div class="feature-grid">
        <article v-for="pillar in pillars" :key="pillar.title" class="feature-card">
          <h3>{{ pillar.title }}</h3>
          <p>{{ pillar.text }}</p>
        </article>
      </div>
    </section>

    <section class="section-block split-band">
      <div>
        <p class="eyebrow">Seu próximo passo</p>
        <h2>Monte seu herói e entre na aventura</h2>
        <p>Use o compêndio para escolher classe, espécie e caminho. Depois, registre tudo na ficha digital.</p>
      </div>
      <div class="quick-links">
        <RouterLink v-for="link in quickLinks" :key="link.to" :to="link.to">
          {{ link.label }} <span>→</span>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
