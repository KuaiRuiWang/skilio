import { defineStore } from 'pinia';
import { adminLogin, adminLogout } from '../api/admin';

export const useAdminStore = defineStore('admin', {
  state: () => {
    return {
      adminInfo: {
        id: '',
        name: '',
        token: ''
      },
      isLogin: false
    };
  },
  getters: {
    getAdminInfo: (state) => state.adminInfo,
    getLoginStatus: (state) => state.isLogin
  },
  actions: {
    // 设置管理员登录信息
    setAdminInfo(adminInfo: any) {
      this.adminInfo = adminInfo;
      this.isLogin = true;
      // 保存token到本地
      localStorage.setItem('token', adminInfo.token);
      localStorage.setItem('adminInfo', JSON.stringify(adminInfo));
    },
    
    // 清除管理员登录信息
    clearAdminInfo() {
      this.adminInfo = {
        id: '',
        name: '',
        token: ''
      };
      this.isLogin = false;
      localStorage.removeItem('token');
      localStorage.removeItem('adminInfo');
    },
    
    // 从本地存储恢复管理员信息
    restoreAdminInfo() {
      const adminInfoStr = localStorage.getItem('adminInfo');
      const token = localStorage.getItem('token');
      
      if (adminInfoStr && token) {
        this.adminInfo = JSON.parse(adminInfoStr);
        this.isLogin = true;
        return true;
      }
      return false;
    },
    
    // 管理员登录
    async loginAdmin(username: string, password: string) {
      try {
        const res = await adminLogin({ username, password });
        this.setAdminInfo(res.data);
        return Promise.resolve(res);
      } catch (error) {
        return Promise.reject(error);
      }
    },
    
    // 管理员登出
    async logoutAdmin() {
      try {
        // 调用后端登出接口
        await adminLogout();
        // 清除本地存储的管理员信息
        this.clearAdminInfo();
        return Promise.resolve();
      } catch (error) {
        // 即使API调用失败，也清除本地信息
        this.clearAdminInfo();
        return Promise.reject(error);
      }
    }
  }
}); 