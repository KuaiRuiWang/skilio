<script>
import NavBar from './components/NavBar.vue'
import BottomNav from './components/BottomNav.vue'

export default {
  name: 'App',
  components: {
    NavBar,
    BottomNav
  }
}
</script>

<template>
  <div class="app-container">
    <NavBar />
    <router-view />
    <BottomNav />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

body {
  background-color: #f5f7fa;
  color: #333;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
}

.app-container {
  padding-bottom: 70px;
}

@media (max-width: 768px) {
  .main-content {
    margin-top: 70px;
  }
}
</style>
