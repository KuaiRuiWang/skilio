<template>
  <view class="container">
    <!-- 顶部用户信息卡片 -->
    <view class="profile-card">
      <view class="avatar-container">
        <image class="avatar" :src="userInfo.avatar || '/static/avatar-default.png'" mode="aspectFill" />
        <view class="camera-icon" @click="changeAvatar">
          <uni-icons type="camera-filled" size="24" color="#fff"></uni-icons>
        </view>
      </view>
	  <view class="user-info">
	    <text class="name" @click="openEditPopup('name')">{{ userInfo.name || '未设置姓名' }}</text>
	    <text class="meta">ID: {{ userInfo.id }}</text>
	  </view>
    </view>

    <!-- 信息面板 -->
    <view class="info-panel">
      <view class="panel-title">账户信息</view>
	  
	  <view class="info-item">
	    <uni-icons class="item-icon" type="wallet" size="24" color="#2196F3"></uni-icons>
	    <view class="item-content">
	      <text class="item-label">技能币</text>
	      <text class="item-value">共{{ skilioCoins }}个</text>
	    </view>
	  </view>
	  
	  
	  <view class="info-item">
	    <uni-icons class="item-icon" type="videocam" size="24" color="#2196F3"></uni-icons>
	    <view class="item-content">
	      <text class="item-label">我的课程</text>
	      <text class="item-value">共{{ skilioCoins }}个</text>
	    </view>
		<uni-icons type="forward" size="20" color="#BDBDBD"></uni-icons>
	  </view>
	  
	  <view class="info-item" @click="getLocation">
	    <uni-icons class="item-icon" type="location" size="24" color="#2196F3"></uni-icons>
	    <view class="item-content">
	      <text class="item-label">我的地址</text>
	      <text class="item-value">{{ location || '未获到地址' }}
		  </text>
	    </view>
	  </view>
	  
      <view class="info-item" @click="openEditPopup('phone')">
        <uni-icons class="item-icon" type="phone-filled" size="24" color="#2196F3"></uni-icons>
        <view class="item-content">
          <text class="item-label">手机号码</text>
          <text class="item-value">{{ userInfo.phone || '点击绑定' }}</text>
        </view>
        <uni-icons type="forward" size="20" color="#BDBDBD"></uni-icons>
      </view>
	  
      <view class="info-item" @click="openEditPopup('email')">
        <uni-icons class="item-icon" type="email-filled" size="24" color="#FF5722"></uni-icons>
        <view class="item-content">
          <text class="item-label">电子邮箱</text>
          <text class="item-value">{{ userInfo.email || '点击绑定' }}</text>
        </view>
        <uni-icons type="forward" size="20" color="#BDBDBD"></uni-icons>
      </view>

      <view class="info-item">
        <uni-icons class="item-icon" type="person-filled" size="24" color="#4CAF50"></uni-icons>
        <view class="item-content">
          <text class="item-label">性别/身份</text>
          <text class="item-value">{{ userInfo.sex }} • {{ idType }}</text>
        </view>
      </view>
    </view>

    <!-- 高级信息面板 -->
    <view class="info-panel">
      <view class="panel-title">高级信息</view>
      
      <view class="info-item">
        <uni-icons class="item-icon" type="lock-filled" size="24" color="#9C27B0"></uni-icons>
        <view class="item-content">
          <text class="item-label">实名认证</text>
          <text class="item-value">{{ idNumberMasked || '未认证' }}</text>
        </view>
        <text class="cert-badge" :class="{ certified: idNumberMasked }">
          {{ idNumberMasked ? '已认证' : '去认证' }}
        </text>
      </view>

      <view class="info-item">
        <uni-icons class="item-icon" type="calendar-filled" size="24" color="#009688"></uni-icons>
        <view class="item-content">
          <text class="item-label">注册时间</text>
		  <uni-dateformat class="item-value" :date="userInfo.createTime"></uni-dateformat>
        </view>
      </view>
    </view>
  </view>
  
  <uni-popup ref="editPopup" type="bottom">
        <view class="edit-popup">
          <view class="popup-header">
            <text class="popup-title">修改{{ title }}</text>
            <uni-icons type="close" size="24" color="#999" @click="closeEditPopup"></uni-icons>
          </view>
          <view class="popup-content">
            <input v-model="editValue" :placeholder="`请输入${title}`" />
          </view>
          <view class="popup-footer">
            <button @click="saveEdit">保存</button>
          </view>
        </view>
    </uni-popup>
</template>

<script setup>
import { reactive, computed, ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app'
import request from '@/utils/request.js'; // 根据实际路径调整
const token= uni.getStorageSync('token')


// 页面加载生命周期
onLoad(() => {
  // 添加鉴权判断
  if (!token) {
    uni.redirectTo({ url: 'pages/launch/launch' })
    return
  }
  getUserInfo()
})


const getUserInfo=()=>{
	// 示例：GET 请求
	request({
	  url: '/user/getUserInfo', // 接口路径
	  method: 'GET',
	})
	.then((res) => {
		userInfo.value=res.data
		console.log(res.data)
	})
	.catch((err) => {
	    console.error('请求失败,请检查网络环境', err);
	});
}

// 用户信息数据
const userInfo = ref({
  id: null,         // 数字类型用null，字符串类型可用''
  name: '',
  sex: '',
  phone: '',
  email: '', 
  id_number: '',
  avatar: 'http://8.134.185.186:9000/skilio/image/2025-03-15/bd8efb41-9572-48f7-ba56-7a5d2e81774e.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=minio_twTcAx%2F20250315%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20250315T094357Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Signature=b966b6795e0caec9d47b2a7c499cc37d9b9a85d20399d70a11782fc33e5db64c',
  create_time: ''
});

const skilioCoins=ref(0)



// 计算属性
const idType = computed(() => userInfo.id_number ? '已实名' : '未实名');
const idNumberMasked = computed(() => {
  if (!userInfo.id_number) return '';
  const str = userInfo.id_number;
  return `${str.substr(0, 3)}************${str.substr(-4)}`;
});
// const createTimeFormatted = computed(() => 
//   userInfo.create_time.replace(/-/g, '.').substr(0, 16)
// );

// 方法
const shortId = (val) => `#${val.toString().slice(-6)}`;



const changeAvatar = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['original', 'compressed'],
    sourceType: ['album'],
    success: function (res) {
      const tempFilePaths = res.tempFilePaths;
      uni.uploadFile({
        url: 'http://localhost:8080/common/upload/image',
        filePath: tempFilePaths[0],
        name: 'file',
        success: (uploadFileRes) => {
          try {
            // 解析返回的 JSON 字符串
            const response = JSON.parse(uploadFileRes.data);
            
            if (response.code === 1) {
              // 提取图片 URL（根据接口结构，URL 在 data 字段中）
              const imageUrl = response.data;
              console.log(imageUrl)
              // 这里可以更新头像的显示（假设 this.avatarUrl 是绑定的头像地址）
              userInfo.value.avatar = imageUrl;
              updataUserInfo();
              // 可选：提示用户上传成功
              uni.showToast({
                title: '头像更新成功',
                icon: 'success'
              });
            } else {
              // 处理接口返回的错误
              uni.showToast({
                title: response.msg || '上传失败',
                icon: 'none'
              });
            }
          } catch (error) {
            // 处理 JSON 解析错误或其他异常
            console.error('解析响应数据失败:', error);
            uni.showToast({
              title: '数据解析失败',
              icon: 'none'
            });
          }
        },
        fail: (error) => {
          // 处理上传失败（如网络错误）
          console.error('上传失败:', error);
          uni.showToast({
            title: '上传失败，请重试',
            icon: 'none'
          });
        }
      });
    },
    fail: (error) => {
      // 处理选择图片失败
      console.error('选择图片失败:', error);
      uni.showToast({
        title: '选择图片失败',
        icon: 'none'
      });
    }
  });
};

// 修改框相关逻辑
const editPopup = ref(null);
const editField = ref('');
const editValue = ref('');
const title=ref('');
const openEditPopup = (field) => {
  if(field==='phone'){
	  title.value='手机号码'
  }else if(field==='email'){
	  title.value='电子邮箱'
  }else if(field==='name'){
	  title.value='名字'
  }
  editField.value = field;
  editValue.value = userInfo.value[field] || '';
  editPopup.value.open();
};

const closeEditPopup = () => {
  editPopup.value.close();
};

const saveEdit = () => {
  userInfo.value[editField.value] = editValue.value;
  closeEditPopup();
  // 这里可以添加保存到服务器的逻辑
  updataUserInfo();
};

const updataUserInfo = () =>{
	request({
		  url: '/user/updateUserInfo',
		  method: 'PUT',
		  data : userInfo.value
	}).then((res)=>{
		  console.log(res)
		  getUserInfo()
	})
}

const location=ref('')
// 响应式数据声明
const x = ref(0)
const y = ref(0)
const getLocation =  () => {
  const that = ref(null) // 使用 ref 包裹以保持响应式
  try {
    // 获取用户权限设置
    const res =  uni.getSetting({
      success: (res) => {
        console.log(res)
        
        if (!res.authSetting['scope.userLocation']) {
          // 弹出授权窗口
          uni.authorize({
            scope: 'scope.userLocation',
            success: () => {
              // 获取位置信息
              uni.getLocation({
                type: 'wgs84',
                success: (res) => {
                  that.value = res.longitude // 更新响应式数据
                  y.value = res.latitude
                  console.log('当前位置的经度：', res.longitude)
                  console.log('当前位置的纬度：', res.latitude)
                  uni.showToast({
                    title: `当前位置的经纬度：${res.longitude},${res.latitude}`,
                    icon: 'success',
                    mask: true
                  })
                },
                fail: (error) => {
                  console.error('定位失败', error)
                }
              })
            },
            fail: (error) => {
              console.error('授权失败', error)
              uni.showModal({
                title: '提示',
                content: '若点击不授权，将无法使用位置功能',
                cancelText: '不授权',
                confirmText: '授权',
                success: (res) => {
                  if (res.confirm) {
                    uni.openSetting()
                  }
                }
              })
            }
          })
        } else {
          // 已授权直接获取位置
          uni.getLocation({
            type: 'wgs84',
            success: (res) => {
              x.value = res.longitude
              y.value = res.latitude
			  getLocationByXY(x.value,y.value)
              uni.showToast({
                title: `当前位置的经纬度：${res.longitude},${res.latitude}`,
                icon: 'success',
                mask: true
              })
            },
            fail: (error) => {
              uni.showToast({
                title: '请勿频繁调用！',
                icon: 'none',
              })
            }
          })
        }
      }
    })
  } catch (error) {
    console.error('获取设置失败', error)
  }
}
const getLocationByXY=(x,y)=>{
	console.log('当前位置的经度:',x,'当前位置的纬度:',y)
}
</script>

<style lang="scss" scoped>
/* 更新背景为渐变色 */
.container {
  background: linear-gradient(135deg, #f5f6fa, #e0eafc);
  min-height: 100vh;
  padding: 20rpx;
}

.profile-card {
  background: linear-gradient(135deg, #6777ef, #6c5ce7);
  border-radius: 16rpx;
  padding: 40rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 8rpx 24rpx rgba(103, 119, 239, 0.2);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;

  .avatar-container {
    position: relative;
    width: 140rpx;
    height: 140rpx;
    margin-bottom: 30rpx;

    .avatar {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      border: 4rpx solid rgba(255, 255, 255, 0.2);
    }

    .camera-icon {
      position: absolute;
      right: -6rpx;
      bottom: -6rpx;
      background: #2196F3;
      width: 48rpx;
      height: 48rpx;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: 0 4rpx 12rpx rgba(33, 150, 243, 0.3);
    }
  }

  .user-info {
    padding-left: 70rpx;
    .name {
      display: block;
      font-size: 40rpx;
      color: #fff;
      font-weight: 600;
      margin-bottom: 10rpx;
    }

    .meta {
      font-size: 26rpx;
      color: rgba(255, 255, 255, 0.9);
    }
  }
}

.info-panel {
  background: #fff;
  border-radius: 16rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);

  .panel-title {
    padding: 28rpx 32rpx;
    font-size: 30rpx;
    color: #2d3436;
    font-weight: 500;
    border-bottom: 2rpx solid #f1f2f6;
  }
}

.info-item {
  display: flex;
  align-items: center;
  padding: 32rpx;
  transition: all 0.2s;

  &:active {
    background: #f8f9fa;
  }

  .item-icon {
    margin-right: 24rpx;
    flex-shrink: 0;
  }

  .item-content {
    flex: 1;
    margin-right: 20rpx;

    .item-label {
      display: block;
      font-size: 30rpx;
      color: #2d3436;
      margin-bottom: 8rpx;
    }

    .item-value {
      font-size: 26rpx;
      color: #636e72;
    }
  }

  .cert-badge {
    font-size: 24rpx;
    padding: 8rpx 20rpx;
    border-radius: 40rpx;
    background: #e3f2fd;
    color: #2196F3;

    &.certified {
      background: #e8f5e9;
      color: #4CAF50;
    }
  }
}

.edit-popup {
  background: #fff;
  padding: 40rpx;
  border-radius: 16rpx 16rpx 0 0;

  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40rpx;

    .popup-title {
      font-size: 32rpx;
      font-weight: 600;
      color: #2d3436;
    }
  }

  .popup-content {
    margin-bottom: 40rpx;

    input {
      width: 90%;
      height: 80rpx;
      padding: 0 20rpx;
      border: 2rpx solid #f1f2f6;
      border-radius: 8rpx;
      font-size: 28rpx;
      color: #2d3436;
    }
  }

  .popup-footer {
    button {
      width: 100%;
      height: 80rpx;
      line-height: 80rpx;
      background: #2196F3;
      color: #fff;
      font-size: 32rpx;
      border-radius: 8rpx;
      box-shadow: 0 4rpx 12rpx rgba(33, 150, 243, 0.3);
    }
  }
}
</style>