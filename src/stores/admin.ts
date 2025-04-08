import { defineStore } from 'pinia';
import { adminLogin, adminLogout } from '../api/admin';

// 定义管理员信息接口
interface AdminInfo {
  id: string;
  name: string;
  token: string;
  permissionLevel?: number;
}

export const useAdminStore = defineStore('admin', {
  state: () => {
    return {
      adminInfo: {
        id: '',
        name: '',
        token: '',
        permissionLevel: 0
      } as AdminInfo,
      isLogin: false
    };
  },
  getters: {
    getAdminInfo: (state) => state.adminInfo,
    getLoginStatus: (state) => state.isLogin
  },
  actions: {
    // 设置管理员登录信息
    setAdminInfo(adminInfo: AdminInfo) {
      console.log('设置管理员信息:', adminInfo);
      
      // 确保adminInfo不为空
      if (!adminInfo) {
        console.error('adminInfo为空，设置默认值');
        adminInfo = {
          id: '',
          name: '',
          token: '',
          permissionLevel: 0 // 默认为超级管理员
        };
      }
      
      // 检查权限级别是否存在,不存在则设置为0
      if (adminInfo.permissionLevel === undefined || adminInfo.permissionLevel === null) {
        console.warn('管理员权限级别为空,设置为默认值0');
        adminInfo.permissionLevel = 0; // 默认为超级管理员
      }
      
      this.adminInfo = adminInfo;
      this.isLogin = true;
      
      console.log('保存管理员信息到localStorage:', adminInfo);
      
      // 保存token到本地
      localStorage.setItem('token', adminInfo.token);
      localStorage.setItem('adminInfo', JSON.stringify(adminInfo));
    },
    
    // 清除管理员登录信息
    clearAdminInfo() {
      this.adminInfo = {
        id: '',
        name: '',
        token: '',
        permissionLevel: 0
      } as AdminInfo;
      this.isLogin = false;
      localStorage.removeItem('token');
      localStorage.removeItem('adminInfo');
    },
    
    // 从本地存储恢复管理员信息
    restoreAdminInfo() {
      console.log('从本地存储恢复管理员信息');
      const adminInfoStr = localStorage.getItem('adminInfo');
      const token = localStorage.getItem('token');
      
      if (adminInfoStr && token) {
        try {
          const parsedInfo = JSON.parse(adminInfoStr);
          console.log('从localStorage解析的管理员信息:', parsedInfo);
          
          // 确保所有必要字段都存在
          const completeInfo = {
            id: parsedInfo.id || '',
            name: parsedInfo.name || '',
            token: token,
            // 确保权限级别存在，默认为0(超级管理员)
            permissionLevel: parsedInfo.permissionLevel !== undefined && parsedInfo.permissionLevel !== null
              ? parsedInfo.permissionLevel
              : 0
          };
          
          console.log('完整的管理员信息:', completeInfo);
          this.adminInfo = completeInfo;
          this.isLogin = true;
          
          // 如果权限级别不存在，重新存储完整信息到localStorage
          if (parsedInfo.permissionLevel === undefined || parsedInfo.permissionLevel === null) {
            console.warn('本地存储中权限级别缺失,更新localStorage');
            localStorage.setItem('adminInfo', JSON.stringify(completeInfo));
          }
          
          return true;
        } catch (e) {
          console.error('解析localStorage中的adminInfo失败:', e);
          this.clearAdminInfo();
          return false;
        }
      }
      
      console.log('localStorage中没有找到管理员信息');
      return false;
    },
    
    // 管理员登录
    async loginAdmin(username: string, password: string) {
      try {
        console.log('执行登录操作:', username);
        const res = await adminLogin({ username, password });
        
        console.log('登录响应:', res);
        if (res && res.data) {
          // 确保权限级别存在
          if (res.data.permissionLevel === undefined || res.data.permissionLevel === null) {
            console.warn('登录响应中没有权限级别,尝试从数据库查询');
            
            // 根据登录成功返回的ID查询详细信息
            try {
              if (res.data.id) {
                console.log('使用ID查询详细信息:', res.data.id);
                const employeeRes = await fetch(`/api/admin/employee/${res.data.id}`, {
                  method: 'GET',
                  headers: {
                    'Content-Type': 'application/json',
                    'token': res.data.token
                  }
                });
                
                if (employeeRes.ok) {
                  const employeeData = await employeeRes.json();
                  console.log('获取到的员工详细信息:', employeeData);
                  
                  if (employeeData && employeeData.code === 1 && employeeData.data) {
                    // 合并权限信息
                    res.data.permissionLevel = employeeData.data.permissionLevel;
                    console.log('从详细信息中获取到权限级别:', res.data.permissionLevel);
                  }
                }
              }
            } catch (detailError) {
              console.error('获取详细信息失败:', detailError);
            }
            
            // 如果仍然没有权限级别,使用默认值
            if (res.data.permissionLevel === undefined || res.data.permissionLevel === null) {
              // 通过用户名判断可能的角色
              if (username.includes('admin')) {
                res.data.permissionLevel = 0; // 超级管理员
              } else if (username.includes('manager')) {
                res.data.permissionLevel = 1; // 普通管理员
              } else {
                res.data.permissionLevel = 2; // 普通员工
              }
              console.warn('使用默认权限级别:', res.data.permissionLevel);
            }
          }
          
          this.setAdminInfo(res.data);
          console.log('登录成功,设置用户信息完成');
        } else {
          console.error('登录响应格式错误');
          throw new Error('登录响应格式错误');
        }
        
        return Promise.resolve(res);
      } catch (error) {
        console.error('登录失败:', error);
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