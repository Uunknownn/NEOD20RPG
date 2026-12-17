import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  { path: '/', name: 'inicio', component: HomeView },
  { path: '/classes', name: 'classes', component: () => import('../views/ClassesView.vue') },
  { path: '/especies', name: 'especies', component: () => import('../views/SpeciesView.vue') },
  { path: '/caminhos', name: 'caminhos', component: () => import('../views/PathsView.vue') },
  { path: '/talentos', name: 'talentos', component: () => import('../views/FeatsView.vue') },
  { path: '/defeitos', name: 'defeitos', component: () => import('../views/FlawsView.vue') },
  { path: '/equipamentos', name: 'equipamentos', component: () => import('../views/EquipmentView.vue') },
  { path: '/itens', name: 'itens', component: () => import('../views/ItemsView.vue') },
  { path: '/ficha', name: 'ficha', component: () => import('../views/CharacterSheetView.vue') },
  { path: '/guia', name: 'guia', component: () => import('../views/GuideView.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
