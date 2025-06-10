<template>
  <el-form ref="formRef" :model="form" :rules="rules" label-width="0">
    <el-form-item prop="username" label="">
      <el-input v-model.trim="form.username" maxlength="45" placeholder="请输入账号" clearable />
    </el-form-item>
    <el-form-item prop="password" label="">
      <el-input
        v-model.trim="form.password"
        type="password"
        maxlength="45"
        placeholder="请输入密码"
        clearable
        @keyup.enter="handleLogin()"
      />
    </el-form-item>
    <el-form-item prop="code" label="">
      <div class="code-container">
        <el-input
          v-model.trim="form.code"
          maxlength="20"
          placeholder="请输入验证码"
          clearable
          class="code-input"
          @keyup.enter="handleLogin()"
        />
        <div class="code-wrap">
          <img :src="codeImg" alt="" @click="loadCode()" />
        </div>
      </div>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" :loading="loading" class="login-btn" @click="handleLogin()"> 登 录</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { useLogin } from "./use-login.js"
const {
  form,
  formRef,
  codeImg,
  loadCode,
  loading,
  rules,
  handlePasswordLogin: handleLogin,
} = useLogin()

loadCode()
</script>

<style scoped lang="scss">
.code-container {
  display: flex;
  align-items: center;
}

.code-input {
  flex: 1;
}

.code-wrap {
  border: 1px solid #ccc;
  border-radius: 5px;
  overflow: hidden;
  height: 42px;
  width: 100px;
  text-align: center;
  margin-left: 10px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    height: 100%;
    max-width: 100%;
  }
}

.login-btn {
  width: 100%;
  //margin-top: 20px;
  height: 42px;
  margin-top: 10px;
  background: #3f3f3f;
  border: none;
}

.forget-wrap {
  //border: 1px dashed black;
  text-align: left;
  position: relative;
  top: -12px;

  .password-find {
    color: #666;
    text-decoration: underline;
    font-size: 13px;
    cursor: pointer;

    &:hover {
      color: $--primary-color;
    }
  }
}
</style>
