import router from './index'
import { useUserStore } from '../stores/user'

// 不需要登录就可以访问的白名单路由
const whiteList = ['/discover', '/login', '/register', '/skill', '/test-chat']

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  const isLoggedIn = userStore.isLoggedIn

  // 如果已登录
  if (isLoggedIn) {
    if (to.path === '/login' || to.path === '/register') {
      // 已登录用户访问登录或注册页面，重定向到首页
      next({ path: '/discover' })
    } else {
      // 已登录用户访问其他页面，放行
      next()
    }
  } else {
    // 未登录情况处理
    // 检查是否是白名单路径或包含在白名单路径中（比如/skill/:id）
    const inWhiteList = whiteList.some(path => to.path === path || (path === '/skill' && to.path.startsWith(path)))

    if (inWhiteList) {
      // 在白名单中的路径，直接放行
      next()
    } else {
      // 不在白名单中的路径，重定向到登录页面
      next({ path: '/login', query: { redirect: to.fullPath } })
    }
  }
})

// 路由后置守卫，处理页面滚动和清理工作
router.afterEach((to, from) => {
  // 重置滚动位置
  window.scrollTo(0, 0)

  // 如果从"我的"页面切换到其他页面，可以在这里添加额外的清理逻辑
  if (from.path === '/profile') {
    console.log('从个人页面切换到其他页面')
    // 这里可以添加额外的清理逻辑，如果需要的话
  }
})

export default router 