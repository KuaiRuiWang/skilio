import { createRouter, createWebHashHistory } from 'vue-router';
// import dynamicRouters from './dynamic-routers.js';
import socket from '@/utils/socket';
import { ACCESS_TOKEN } from '@/constants/key';
// import { getUserInfo } from '@/api/index';

const routes = [
  {
    path: '/',
    component: () => import('@/views/home/index.vue'),
  },
  {
    path: '/meeting/index',
    component: () => import('@/views/meeting/index.vue'),
    beforeEnter: async (to, from) => {
      try {
        // const { meetingId } = to.query;
        // const ticket = $storage.get(ACCESS_TOKEN);
        await socket.open();
        return true;
      } catch (e) {
        console.error(e);
        // return '/404';
      }
    },
  },
  {
    path: '/login',
    component: () => import('@/views/login/index.vue'),
  },
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

function hasToken() {
  return !!$storage.get(ACCESS_TOKEN);
}

//页面白名单
const whiteList = ['/login', '/404', '/401', '/500'];
let firstLoad = true;
router.beforeEach(async (to, from) => {
  return true;
  // if (hasToken()) {
  //   if (to.path === '/login') {
  //     return { path: '/' };
  //   }
  //   if (firstLoad) {
  //     firstLoad = false;
  //     const userInfo = await getUserInfo();
  //     return to;
  //   }
  // } else if (whiteList.includes(to.path)) {
  //   return true;
  // } else {
  //   firstLoad = true;
  //   return { path: '/login' };
  // }
});

export function setup(app) {
  app.use(router);
}
