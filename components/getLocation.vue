<template>
  <view>
    <button type="" @click="getLocation">获取位置</button>
    <view>经度：{{ x }}</view>
    <view>纬度：{{ y }}</view>
  </view>
</template>

<script setup>
// Vue3 使用 composition API 语法
import { ref } from 'vue'

// 响应式数据声明
const x = ref(0)
const y = ref(0)

const getLocation = async () => {
  const that = ref(null) // 使用 ref 包裹以保持响应式
  
  try {
    // 获取用户权限设置
    const res = await uni.getSetting({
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
</script>

<style lang="scss">
/* 样式保持不变 */
</style>