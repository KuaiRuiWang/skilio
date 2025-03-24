<script setup lang="ts">
import { ref, reactive } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Setting, Document, User, Check, RefreshLeft, Plus } from '@element-plus/icons-vue';

// 系统设置数据
const systemSettings = reactive({
  platformName: 'Skilio',
  platformLogo: '/logo.png',
  contactEmail: 'admin@skilio.com',
  contactPhone: '400-123-4567',
  allowRegistration: true,
  requireEmailVerification: true,
  allowThirdPartyLogin: true,
  newUserReward: 50,
  inviteReward: 20
});

// 系统设置默认值
const defaultSystemSettings = {
  platformName: 'Skilio',
  platformLogo: '/logo.png',
  contactEmail: 'admin@skilio.com',
  contactPhone: '400-123-4567',
  allowRegistration: true,
  requireEmailVerification: true,
  allowThirdPartyLogin: true,
  newUserReward: 50,
  inviteReward: 20
};

// 内容管理设置
const contentSettings = reactive({
  enableContentReview: true,
  enableSensitiveWordFilter: true,
  enableAIContentDetection: true,
  defaultContentSort: 'popular',
  sensitiveWords: `赌博
博彩
色情
暴力
诈骗
非法
违禁品`
});

// 内容管理默认值
const defaultContentSettings = {
  enableContentReview: true,
  enableSensitiveWordFilter: true,
  enableAIContentDetection: true,
  defaultContentSort: 'popular',
  sensitiveWords: `赌博
博彩
色情
暴力
诈骗
非法
违禁品`
};

// 财务设置
const financeSettings = reactive({
  platformFeePercentage: 10,
  minimumWithdrawal: 100,
  withdrawalCycle: 'weekly',
  automaticSettlement: true,
  settlementDay: 1, // 1-31，表示每月几号自动结算
  settlementMinimumAmount: 50
});

// 财务设置默认值
const defaultFinanceSettings = {
  platformFeePercentage: 10,
  minimumWithdrawal: 100,
  withdrawalCycle: 'weekly',
  automaticSettlement: true,
  settlementDay: 1,
  settlementMinimumAmount: 50
};

// 当前激活的选项卡
const activeTab = ref('system');

// 恢复默认设置
const restoreDefaults = () => {
  ElMessageBox.confirm(
    '确定要恢复默认设置吗？这将丢失所有自定义设置',
    '恢复默认设置',
    {
      confirmButtonText: '确定恢复',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(() => {
      if (activeTab.value === 'system') {
        // 恢复系统设置
        systemSettings.platformName = defaultSystemSettings.platformName;
        systemSettings.platformLogo = defaultSystemSettings.platformLogo;
        systemSettings.contactEmail = defaultSystemSettings.contactEmail;
        systemSettings.contactPhone = defaultSystemSettings.contactPhone;
        systemSettings.allowRegistration = defaultSystemSettings.allowRegistration;
        systemSettings.requireEmailVerification = defaultSystemSettings.requireEmailVerification;
        systemSettings.allowThirdPartyLogin = defaultSystemSettings.allowThirdPartyLogin;
        systemSettings.newUserReward = defaultSystemSettings.newUserReward;
        systemSettings.inviteReward = defaultSystemSettings.inviteReward;
        ElMessage.success('系统基本设置已恢复默认值');
      } else if (activeTab.value === 'content') {
        // 恢复内容管理设置
        contentSettings.enableContentReview = defaultContentSettings.enableContentReview;
        contentSettings.enableSensitiveWordFilter = defaultContentSettings.enableSensitiveWordFilter;
        contentSettings.enableAIContentDetection = defaultContentSettings.enableAIContentDetection;
        contentSettings.defaultContentSort = defaultContentSettings.defaultContentSort;
        contentSettings.sensitiveWords = defaultContentSettings.sensitiveWords;
        ElMessage.success('内容管理设置已恢复默认值');
      } else if (activeTab.value === 'finance') {
        // 恢复财务设置
        financeSettings.platformFeePercentage = defaultFinanceSettings.platformFeePercentage;
        financeSettings.minimumWithdrawal = defaultFinanceSettings.minimumWithdrawal;
        financeSettings.withdrawalCycle = defaultFinanceSettings.withdrawalCycle;
        financeSettings.automaticSettlement = defaultFinanceSettings.automaticSettlement;
        financeSettings.settlementDay = defaultFinanceSettings.settlementDay;
        financeSettings.settlementMinimumAmount = defaultFinanceSettings.settlementMinimumAmount;
        ElMessage.success('财务设置已恢复默认值');
      }
    })
    .catch(() => {
      ElMessage.info('已取消恢复操作');
    });
};

// 保存设置
const saveSettings = () => {
  ElMessage.success('设置已保存');
  // 保存逻辑
};
</script>

<template>
  <div class="settings-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <div class="page-title">系统设置</div>
      <div class="page-actions">
        <el-button :icon="RefreshLeft" @click="restoreDefaults">恢复默认</el-button>
        <el-button type="primary" :icon="Check" @click="saveSettings">保存设置</el-button>
      </div>
    </div>
    
    <!-- 设置选项卡 -->
    <div class="settings-content">
      <div class="settings-tabs">
        <div 
          class="settings-tab" 
          :class="{ active: activeTab === 'system' }"
          @click="activeTab = 'system'"
        >
          <el-icon><Setting /></el-icon>
          <span>系统基本设置</span>
        </div>
        <div 
          class="settings-tab" 
          :class="{ active: activeTab === 'content' }"
          @click="activeTab = 'content'"
        >
          <el-icon><Document /></el-icon>
          <span>内容管理设置</span>
        </div>
        <div 
          class="settings-tab" 
          :class="{ active: activeTab === 'finance' }"
          @click="activeTab = 'finance'"
        >
          <el-icon><User /></el-icon>
          <span>财务设置</span>
        </div>
      </div>
      
      <div class="settings-panel">
        <!-- 系统基本设置 -->
        <div v-if="activeTab === 'system'" class="settings-section">
          <div class="settings-section-title">
            <el-icon><Setting /></el-icon>
            系统基本设置
          </div>
          
          <el-card class="settings-card">
            <template #header>
              <div class="card-header">
                <span>平台信息</span>
              </div>
            </template>
            <div class="form-row">
              <div class="form-col">
                <el-form label-position="top">
                  <el-form-item label="平台名称">
                    <el-input v-model="systemSettings.platformName" placeholder="平台名称" />
                  </el-form-item>
                  
                  <el-form-item label="平台Logo">
                    <el-upload
                      class="avatar-uploader"
                      action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
                      :show-file-list="false"
                    >
                      <img v-if="systemSettings.platformLogo" :src="systemSettings.platformLogo" class="avatar" />
                      <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
                    </el-upload>
                  </el-form-item>
                </el-form>
              </div>
              
              <div class="form-col">
                <el-form label-position="top">
                  <el-form-item label="联系邮箱">
                    <el-input v-model="systemSettings.contactEmail" placeholder="联系邮箱" />
                  </el-form-item>
                  
                  <el-form-item label="联系电话">
                    <el-input v-model="systemSettings.contactPhone" placeholder="联系电话" />
                  </el-form-item>
                </el-form>
              </div>
            </div>
          </el-card>
          
          <el-card class="settings-card">
            <template #header>
              <div class="card-header">
                <span>用户设置</span>
              </div>
            </template>
            <div class="switch-list">
              <div class="switch-item">
                <div class="switch-info">
                  <span class="switch-label">允许用户注册</span>
                  <span class="switch-desc">开启后允许新用户在平台注册账号</span>
                </div>
                <el-switch v-model="systemSettings.allowRegistration" />
              </div>
              
              <div class="switch-item">
                <div class="switch-info">
                  <span class="switch-label">需要邮箱验证</span>
                  <span class="switch-desc">开启后新用户需通过邮箱验证才能激活账号</span>
                </div>
                <el-switch v-model="systemSettings.requireEmailVerification" />
              </div>
              
              <div class="switch-item">
                <div class="switch-info">
                  <span class="switch-label">允许第三方登录</span>
                  <span class="switch-desc">开启后允许用户通过第三方账号登录平台</span>
                </div>
                <el-switch v-model="systemSettings.allowThirdPartyLogin" />
              </div>
            </div>
            
            <div class="form-row">
              <div class="form-col">
                <el-form label-position="top">
                  <el-form-item label="新用户注册奖励">
                    <el-input-number v-model="systemSettings.newUserReward" :min="0" :max="200" class="full-width" />
                    <div class="form-help">新用户注册后将获得的技能币数量</div>
                  </el-form-item>
                </el-form>
              </div>
              
              <div class="form-col">
                <el-form label-position="top">
                  <el-form-item label="邀请奖励">
                    <el-input-number v-model="systemSettings.inviteReward" :min="0" :max="100" class="full-width" />
                    <div class="form-help">成功邀请一位新用户将获得的技能币数量</div>
                  </el-form-item>
                </el-form>
              </div>
            </div>
          </el-card>
        </div>
        
        <!-- 内容管理设置 -->
        <div v-if="activeTab === 'content'" class="settings-section">
          <div class="settings-section-title">
            <el-icon><Document /></el-icon>
            内容管理设置
          </div>
          
          <el-card class="settings-card">
            <template #header>
              <div class="card-header">
                <span>内容审核</span>
              </div>
            </template>
            <div class="switch-list">
              <div class="switch-item">
                <div class="switch-info">
                  <span class="switch-label">内容审核</span>
                  <span class="switch-desc">开启后所有新发布的内容需要经过审核才能显示</span>
                </div>
                <el-switch v-model="contentSettings.enableContentReview" />
              </div>
              
              <div class="switch-item">
                <div class="switch-info">
                  <span class="switch-label">敏感词过滤</span>
                  <span class="switch-desc">开启后将自动过滤包含敏感词的内容</span>
                </div>
                <el-switch v-model="contentSettings.enableSensitiveWordFilter" />
              </div>
              
              <div class="switch-item">
                <div class="switch-info">
                  <span class="switch-label">AI内容检测</span>
                  <span class="switch-desc">开启后使用AI技术自动检测违规内容</span>
                </div>
                <el-switch v-model="contentSettings.enableAIContentDetection" />
              </div>
            </div>
          </el-card>
          
          <el-card class="settings-card">
            <template #header>
              <div class="card-header">
                <span>内容配置</span>
              </div>
            </template>
            <el-form label-position="top">
              <el-form-item label="默认内容排序">
                <el-select v-model="contentSettings.defaultContentSort" class="full-width">
                  <el-option label="最新发布" value="newest" />
                  <el-option label="热门程度" value="popular" />
                  <el-option label="推荐内容" value="recommended" />
                </el-select>
                <div class="form-help">设置用户访问平台时看到的默认内容排序方式</div>
              </el-form-item>
              
              <el-form-item label="敏感词列表">
                <el-input
                  type="textarea"
                  v-model="contentSettings.sensitiveWords"
                  :rows="7"
                  placeholder="每行输入一个敏感词"
                />
                <div class="form-help">包含敏感词的内容将被自动过滤或标记待审核</div>
              </el-form-item>
            </el-form>
          </el-card>
        </div>
        
        <!-- 财务设置 -->
        <div v-if="activeTab === 'finance'" class="settings-section">
          <div class="settings-section-title">
            <el-icon><User /></el-icon>
            财务设置
          </div>
          
          <el-card class="settings-card">
            <template #header>
              <div class="card-header">
                <span>交易设置</span>
              </div>
            </template>
            <div class="form-row">
              <div class="form-col">
                <el-form label-position="top">
                  <el-form-item label="平台抽成比例 (%)">
                    <el-input-number 
                      v-model="financeSettings.platformFeePercentage" 
                      :min="0" 
                      :max="30" 
                      :step="0.5"
                      class="full-width"
                    />
                    <div class="form-help">平台从每笔交易中收取的比例</div>
                  </el-form-item>
                  
                  <el-form-item label="最低提现金额">
                    <el-input-number 
                      v-model="financeSettings.minimumWithdrawal" 
                      :min="0" 
                      :max="500"
                      class="full-width"
                    />
                    <div class="form-help">用户可提现的最低金额</div>
                  </el-form-item>
                </el-form>
              </div>
              
              <div class="form-col">
                <el-form label-position="top">
                  <el-form-item label="提现周期">
                    <el-select v-model="financeSettings.withdrawalCycle" class="full-width">
                      <el-option label="每日" value="daily" />
                      <el-option label="每周" value="weekly" />
                      <el-option label="每月" value="monthly" />
                    </el-select>
                    <div class="form-help">用户可以提交提现申请的周期</div>
                  </el-form-item>
                </el-form>
              </div>
            </div>
          </el-card>
          
          <el-card class="settings-card">
            <template #header>
              <div class="card-header">
                <span>结算设置</span>
              </div>
            </template>
            <div class="switch-list">
              <div class="switch-item">
                <div class="switch-info">
                  <span class="switch-label">自动结算</span>
                  <span class="switch-desc">开启后系统将按照设定的时间自动进行结算</span>
                </div>
                <el-switch v-model="financeSettings.automaticSettlement" />
              </div>
            </div>
            
            <div class="form-row" v-if="financeSettings.automaticSettlement">
              <div class="form-col">
                <el-form label-position="top">
                  <el-form-item label="结算日期">
                    <el-input-number 
                      v-model="financeSettings.settlementDay" 
                      :min="1" 
                      :max="31"
                      class="full-width"
                    />
                    <div class="form-help">每月几号自动结算 (1-31)</div>
                  </el-form-item>
                </el-form>
              </div>
              
              <div class="form-col">
                <el-form label-position="top">
                  <el-form-item label="最低结算金额">
                    <el-input-number 
                      v-model="financeSettings.settlementMinimumAmount" 
                      :min="0" 
                      :max="300"
                      class="full-width"
                    />
                    <div class="form-help">自动结算的最低金额要求</div>
                  </el-form-item>
                </el-form>
              </div>
            </div>
          </el-card>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.settings-page {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #303133;
}

.page-actions {
  display: flex;
  gap: 12px;
}

.settings-content {
  display: flex;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.settings-tabs {
  width: 220px;
  background-color: #f5f7fa;
  padding: 20px 0;
}

.settings-tab {
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s;
  border-left: 3px solid transparent;
  color: #606266;
}

.settings-tab:hover {
  background-color: #ecf5ff;
  color: #409eff;
}

.settings-tab.active {
  background-color: #ecf5ff;
  color: #409eff;
  border-left: 3px solid #409eff;
  font-weight: 500;
}

.settings-tab .el-icon {
  font-size: 18px;
}

.settings-panel {
  flex: 1;
  padding: 24px;
  background-color: #f9f9f9;
  max-width: calc(100% - 220px);
  overflow-y: auto;
}

.settings-section {
  margin-bottom: 30px;
}

.settings-section-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #303133;
  display: flex;
  align-items: center;
  gap: 10px;
}

.settings-card {
  margin-bottom: 20px;
  border-radius: 8px;
  overflow: hidden;
}

.settings-card :deep(.el-card__header) {
  padding: 15px 20px;
  border-bottom: 1px solid #ebeef5;
  background-color: #f5f7fa;
}

.card-header {
  display: flex;
  align-items: center;
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

.form-row {
  display: flex;
  gap: 24px;
  margin-bottom: 20px;
}

.form-col {
  flex: 1;
}

.switch-list {
  margin-bottom: 20px;
}

.switch-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px dashed #ebeef5;
}

.switch-item:last-child {
  border-bottom: none;
}

.switch-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.switch-label {
  font-weight: 500;
  color: #303133;
}

.switch-desc {
  font-size: 12px;
  color: #909399;
}

.form-help {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
}

.avatar-uploader {
  width: 120px;
  height: 120px;
  border: 1px dashed #d9d9d9;
  border-radius: 8px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: border-color 0.3s;
}

.avatar-uploader:hover {
  border-color: #409eff;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 120px;
  height: 120px;
  line-height: 120px;
  text-align: center;
}

.avatar {
  width: 120px;
  height: 120px;
  display: block;
  object-fit: cover;
}

.full-width {
  width: 100%;
}

:deep(.el-input-number .el-input__wrapper) {
  padding-left: 12px;
  padding-right: 12px;
}
</style> 