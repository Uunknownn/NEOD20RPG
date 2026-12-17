<script setup>
import PageHero from '../components/PageHero.vue'

const steps = [
  { number: '01', title: 'Conceito', text: 'Escolha uma ideia forte: um caçador de monstros, uma nobre exilada ou um estudioso de ruínas proibidas.' },
  { number: '02', title: 'Espécie e classe', text: 'Defina de onde seu personagem vem e qual é o seu papel no grupo. As escolhas devem conversar entre si.' },
  { number: '03', title: 'Atributos', text: 'Distribua os valores entre Força, Destreza, Constituição, Inteligência, Sabedoria e Carisma.' },
  { number: '04', title: 'Talento e defeito', text: 'Escolha uma vantagem marcante e uma fraqueza que traga complicações interessantes.' },
  { number: '05', title: 'Equipamento', text: 'Selecione armas, proteção e itens de viagem de acordo com a sua classe e o tom da campanha.' },
  { number: '06', title: 'Laços', text: 'Crie uma ligação com o mundo: uma pessoa, um lugar ou uma promessa que ainda não foi cumprida.' },
]
</script>

<template>
  <div>
    <PageHero eyebrow="Manual de introdução" title="Guia do Jogo" description="Tudo o que um novo aventureiro precisa para sentar à mesa, rolar o primeiro d20 e entrar em Aethermoor." />

    <section class="guide-layout">
      <aside class="guide-summary">
        <h2>O básico em uma frase</h2>
        <p>Descreva o que quer fazer. Role um d20 e some o modificador adequado. Compare o resultado com a dificuldade definida pelo mestre.</p>
        <div class="difficulty-list">
          <span><strong>10</strong> Fácil</span>
          <span><strong>15</strong> Desafiador</span>
          <span><strong>20</strong> Muito difícil</span>
          <span><strong>25</strong> Heroico</span>
        </div>
      </aside>

      <div class="guide-steps">
        <article v-for="step in steps" :key="step.number" class="guide-step">
          <span class="step-number">{{ step.number }}</span>
          <div>
            <h2>{{ step.title }}</h2>
            <p>{{ step.text }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="section-block rules-band">
      <p class="eyebrow">Durante o jogo</p>
      <h2>Três perguntas antes de rolar os dados</h2>
      <div class="feature-grid">
        <article class="feature-card"><h3>O que você tenta fazer?</h3><p>Declare a intenção com clareza. O mestre dirá qual teste ou consequência faz sentido.</p></article>
        <article class="feature-card"><h3>Qual é o risco?</h3><p>Falhar deve mover a história. Se não houver risco ou pressão, talvez não seja necessário rolar.</p></article>
        <article class="feature-card"><h3>Quem ajuda?</h3><p>Um aliado pode conceder vantagem quando sua ajuda realmente melhora as chances de sucesso.</p></article>
      </div>
    </section>
  </div>
</template>
