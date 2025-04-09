<template>
  <el-card class="skill-card" :body-style="{ padding: '0px' }" shadow="hover" @click="goToDetail">
    <div class="card-image">
      <el-image :src="skill.imageUrl" fit="cover" />
    </div>
    <div class="card-content">
      <span :class="['card-type', skill.type === 1 ? 'type-teach' : 'type-learn']">
        {{ skill.type === 1 ? '我能教' : '想学习' }}
      </span>
      <h4 class="card-title">{{ skill.title }}</h4>
      <p class="card-description">{{ skill.description }}</p>
      <div class="card-footer">
        <div class="user-info">
          <el-avatar :size="24" :src="skill.userAvatar"></el-avatar>
          <span>{{ skill.userName }}</span>
        </div>
        <div class="skill-price">{{ skill.price }}技能币</div>
      </div>
    </div>
  </el-card>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useRouter } from 'vue-router'

export interface Skill {
  id: number
  type: number
  title: string
  description: string
  imageUrl: string
  userName: string
  userAvatar: string
  price: number
}

export default defineComponent({
  name: 'SkillCard',
  props: {
    skill: {
      type: Object as () => Skill,
      required: true
    },
    routePrefix: {
      type: String,
      default: '/skill' // 默认路由前缀
    }
  },
  setup(props) {
    const router = useRouter()

    const goToDetail = () => {
      router.push({
        path: `${props.routePrefix}/${props.skill.id}`,
        query: {
          type: props.skill.type,
          title: props.skill.title
        }
      })
    }

    return {
      goToDetail
    }
  }
})
</script>

<style scoped>
.skill-card {
  border-radius: 10px;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.skill-card:hover {
  transform: translateY(-5px);
}

.card-image {
  height: 160px;
  background-color: #eee;
  overflow: hidden;
}

.card-image .el-image {
  width: 100%;
  height: 100%;
}

.card-content {
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-type {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 15px;
  font-size: 12px;
  margin-bottom: 10px;
}

.type-teach {
  background-color: #e6f7ff;
  color: #1890ff;
}

.type-learn {
  background-color: #f6ffed;
  color: #52c41a;
}

.card-title {
  font-size: 18px;
  margin-bottom: 10px;
  font-weight: 600;
}

.card-description {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #f0f0f0;
  padding-top: 10px;
  font-size: 13px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.skill-price {
  color: #ff6b4a;
  font-weight: bold;
}
</style>