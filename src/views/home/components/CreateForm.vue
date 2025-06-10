<!--
  @Description: CreateForm
  @Author: Mr.Li
  @E-mail: 
  @Date: 11/1/2024 17:47
-->
<template>
  <el-dialog v-model="show" title="创建会议" width="500px">
    <el-form class="mt-15" ref="formRef" :model="form" :rules="rules">
      <!--      <el-form-item prop="title" label="">-->
      <!--        <el-input-->
      <!--          v-model="form.title"-->
      <!--          class="input"-->
      <!--          size="large"-->
      <!--          placeholder="会议名称"-->
      <!--          show-word-limit-->
      <!--          maxlength="20"-->
      <!--        />-->
      <!--      </el-form-item>-->
      <el-form-item prop="password" label="">
        <el-input
          v-model="form.password"
          class="input"
          type="password"
          size="large"
          placeholder="填写你的会议密匙"
          maxlength="100"
          show-password
        />
      </el-form-item>
    </el-form>
    <div class="btn-wrapper">
      <div>
        <el-button :loading="btnLoading" class="btn" type="primary" size="large" @click="handleCreate">
          创建会议
        </el-button>
      </div>
<!--      <div>-->
<!--        <el-button :loading="defaultBtnLoading" class="default" size="large" @click="handleCreateNoPwd">-->
<!--          我不需要会议密码-->
<!--        </el-button>-->
<!--      </div>-->
    </div>
  </el-dialog>
</template>

<script setup>
import { createMeeting } from '@/api';
import { TICKET } from '@/constants/key';

const rules = {
  title: [{ required: true, message: '请输入会议名称' }],
  password: [
    { required: true, message: '请输入密码' },
    { min: 1, max: 100, message: '密匙长度过长' },
  ],
};
const show = ref(false);
const form = ref({
  title: '',
  meetingId: '',
  password: null,
});
const formRef = ref();
const btnLoading = ref(false);
const defaultBtnLoading = ref(false);
const router = useRouter();

async function handleCreate() {
  await formRef.value.validate();
  try {
    btnLoading.value = true;
    const { title, password } = form.value;
    const { meetingId, ticket } = await createMeeting({ title, password });
    $storage.set(TICKET, { meetingId, ticket });
    router.push(`/meeting/index?meetingId=${meetingId}`);
  } finally {
    btnLoading.value = false;
  }
}

async function handleCreateNoPwd() {
  try {
    defaultBtnLoading.value = true;
    const { title, password } = form.value;
    const { meetingId, ticket } = await createMeeting({ title, password });
    $storage.set(TICKET, { meetingId, ticket });
    router.push(`/meeting/index?meetingId=${meetingId}`);
  } finally {
    defaultBtnLoading.value = false;
  }
}

function open() {
  show.value = true;
}

defineExpose({
  open,
});
</script>

<style scoped lang="scss">
.input {
  height: 45px;
}

.btn-wrapper {
  .btn {
    height: 45px;
    background: #3f3f3f;
    //margin-top: 15px;
    width: 100%;
  }

  .default {
    width: 100%;
    margin-top: 10px;
  }
}
</style>
