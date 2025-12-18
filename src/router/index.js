import { createRouter, createWebHistory } from 'vue-router'

// Views
import LoginView from '../views/LoginView.vue'
import DashboardLayout from '../DashboardLayout.vue'
import ProfileView from '../views/ProfileView.vue'
import ShowcaseView from '../views/ShowcaseView.vue'
import ContactView from '../views/ContactView.vue'
import CreativeView from '../views/CreativeView.vue'

const routes = [
  // kapag binuksan ang root URL, mag-redirect sa login
  { path: '/', redirect: '/login' },

  // Login page
  { path: '/login', component: LoginView },

  // Dashboard + child pages
  {
    path: '/portfolio',
    component: DashboardLayout,
    children: [
      { path: 'profile', component: ProfileView },
      { path: 'showcase', component: ShowcaseView },
      { path: 'contact', component: ContactView },
      { path: 'creative', component: CreativeView }
    ]
  },

  // optional: fallback sa login kung may invalid URL
  { path: '/:pathMatch(.*)*', redirect: '/login' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
