import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './style.css'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'

// Create router instance
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/discover'
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('./views/LoginPage.vue')
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('./views/RegisterPage.vue')
    },
    {
      path: '/more',
      name: 'More',
      component: () => import('./views/MorePage.vue')
    },
    {
      path: '/discover',
      name: 'Discover',
      component: () => import('./views/HomePage.vue')
    },
    {
      path: '/match',
      name: 'Match',
      component: () => import('./views/MatchPage.vue')
    },
    {
      path: '/publish',
      name: 'Publish',
      component: () => import('./views/PublishPage.vue')
    },
    {
      path: '/skill/:id',
      name: 'SkillDetail',
      component: () => import('./views/SkillDetailPage.vue')
    },
    {
      path: '/booking',
      name: 'Booking',
      component: () => import('./views/BookingPage.vue')
    },
    {
      path: '/messages',
      name: 'Messages',
      component: () => import('./views/MessagesPage.vue')
    },
    {
      path: '/profile',
      name: 'Profile',
      component: () => import('./views/ProfilePage.vue')
    },
    {
      path: '/settings',
      name: 'Settings',
      component: () => import('./views/SettingsPage.vue')
    },
    {
      path: '/wallet',
      name: 'Wallet',
      component: () => import('./views/WalletPage.vue')
    },
    {
      path: '/achievements',
      name: 'Achievements',
      component: () => import('./views/AchievementPage.vue')
    },
    {
      path: '/leaderboard',
      name: 'Leaderboard',
      component: () => import('./views/LeaderboardPage.vue')
    }
  ]
})

const app = createApp(App)
app.use(ElementPlus)
app.use(router)
app.mount('#app')
