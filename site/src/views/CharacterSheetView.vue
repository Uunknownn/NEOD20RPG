<script setup>
import { reactive, ref } from 'vue'
import PageHero from '../components/PageHero.vue'

const saved = ref(false)
const sheet = reactive({
  name: '',
  player: '',
  className: '',
  species: '',
  path: '',
  level: 1,
  background: '',
  strength: 10,
  dexterity: 10,
  constitution: 10,
  intelligence: 10,
  wisdom: 10,
  charisma: 10,
  hp: 10,
  ac: 10,
  notes: '',
})

function modifier(value) {
  const mod = Math.floor((Number(value) - 10) / 2)
  return mod >= 0 ? `+${mod}` : `${mod}`
}

function saveSheet() {
  localStorage.setItem('neod20-character', JSON.stringify(sheet))
  saved.value = true
  setTimeout(() => { saved.value = false }, 2500)
}

function loadSheet() {
  const stored = localStorage.getItem('neod20-character')
  if (stored) Object.assign(sheet, JSON.parse(stored))
}

loadSheet()
</script>

<template>
  <div>
    <PageHero eyebrow="Arquivo do aventureiro" title="Ficha do Jogador" description="Registre a identidade, os atributos e as notas do seu personagem. Os dados ficam salvos neste navegador." />

    <form class="sheet" @submit.prevent="saveSheet">
      <section class="sheet-panel identity-panel">
        <h2>Identidade</h2>
        <div class="form-grid">
          <label>Nome do personagem<input v-model="sheet.name" placeholder="Ex.: Aelric Vento-Negro" /></label>
          <label>Jogador<input v-model="sheet.player" placeholder="Seu nome" /></label>
          <label>Classe<input v-model="sheet.className" placeholder="Guerreiro, Mago..." /></label>
          <label>Espécie<input v-model="sheet.species" placeholder="Elfo, Anão..." /></label>
          <label>Caminho<input v-model="sheet.path" placeholder="Sentinela do Portão" /></label>
          <label>Nível<input v-model.number="sheet.level" type="number" min="1" max="20" /></label>
          <label class="wide">Antecedente<input v-model="sheet.background" placeholder="Soldado, eremita, nobre..." /></label>
        </div>
      </section>

      <section class="sheet-panel">
        <h2>Atributos</h2>
        <div class="attribute-grid">
          <label v-for="attr in ['strength','dexterity','constitution','intelligence','wisdom','charisma']" :key="attr">
            <span>{{ { strength: 'Força', dexterity: 'Destreza', constitution: 'Constituição', intelligence: 'Inteligência', wisdom: 'Sabedoria', charisma: 'Carisma' }[attr] }}</span>
            <input v-model.number="sheet[attr]" type="number" min="1" max="30" />
            <strong>{{ modifier(sheet[attr]) }}</strong>
          </label>
        </div>
      </section>

      <section class="sheet-panel combat-panel">
        <h2>Defesas</h2>
        <div class="combat-stats">
          <label>Pontos de vida<input v-model.number="sheet.hp" type="number" min="0" /></label>
          <label>Classe de armadura<input v-model.number="sheet.ac" type="number" min="1" /></label>
          <div class="initiative"><span>Iniciativa</span><strong>{{ modifier(sheet.dexterity) }}</strong></div>
        </div>
      </section>

      <section class="sheet-panel wide-panel">
        <h2>História e anotações</h2>
        <textarea v-model="sheet.notes" rows="6" placeholder="Aparência, objetivos, aliados, dívidas e segredos..."></textarea>
      </section>

      <div class="sheet-actions">
        <button type="submit" class="button primary">Salvar ficha</button>
        <span v-if="saved" class="save-note">Ficha salva neste navegador.</span>
      </div>
    </form>
  </div>
</template>
