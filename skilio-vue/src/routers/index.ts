import { createRouter, createWebHistory } from 'vue-router'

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
      component: () => import('../views/LoginPage.vue')
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('../views/RegisterPage.vue')
    },
    {
      path: '/discover',
      name: 'Discover',
      component: () => import('../views/HomePage.vue')
    },
    {
      path: '/match',
      name: 'Match',
      component: () => import('../views/MatchPage.vue')
    },
    {
      path: '/publish',
      name: 'Publish',
      component: () => import('../views/PublishPage.vue'),
      props: true
    },
    {
      path: '/skill/:id',
      name: 'SkillDetail',
      component: () => import('../views/SkillDetailPage.vue')
    },
    {
      path: '/discover/:id',
      name: 'DiscoverDetail',
      component: () => import('../views/SkillDetailPage.vue')
    },
    {
      path: '/booking',
      name: 'Booking',
      component: () => import('../views/BookingPage.vue')
    },
    {
      path: '/messages',
      name: 'Messages',
      component: () => import('../views/MessagesPage.vue')
    },
    {
      path: '/profile',
      name: 'Profile',
      component: () => import('../views/ProfilePage.vue')
    },
    {
      path: '/user/:userId',
      name: 'UserProfile',
      component: () => import('../views/UserProfilePage.vue')
    },
    {
      path: '/settings',
      name: 'Settings',
      component: () => import('../views/SettingsPage.vue')
    },
    {
      path: '/wallet',
      name: 'Wallet',
      component: () => import('../views/WalletPage.vue')
    },
    {
      path: '/achievements',
      name: 'Achievements',
      component: () => import('../views/AchievementPage.vue')
    },
    {
      path: '/achievements/:id',
      name: 'AchievementDetail',
      component: () => import('../views/AchievementDetailPage.vue')
    },
    {
      path: '/leaderboard',
      name: 'Leaderboard',
      component: () => import('../views/LeaderboardPage.vue')
    },
    {
      path: '/test-chat',
      name: 'TestChat',
      component: () => import('../views/TestChatPage.vue')
    }
  ]
})

export default router
