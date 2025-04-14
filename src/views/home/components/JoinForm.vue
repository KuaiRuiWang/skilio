<!--
  @Description: CreateForm
  @Author: Mr.Li
  @E-mail:
  @Date: 11/1/2024 17:47
-->
<template>
  <el-dialog v-model="show" title="加入会议" width="500px">
    <el-form ref="formRef" class="mt-15" :model="form" :rules="rules">
      <el-form-item prop="meetingId" label="">
        <el-input
          v-model="form.meetingId"
          class="input"
          size="large"
          placeholder="会议链接 或 会议ID"
          @keyup.enter="handleJoin"
        />
      </el-form-item>
      <el-form-item prop="password" label="">
        <el-input
          v-model="form.password"
          class="input"
          type="password"
          size="large"
          placeholder="会议密码"
          maxlength="6"
          show-password
          @keyup.enter="handleJoin"
        />
      </el-form-item>
      <el-form-item label="">
        <el-button
          :loading="btnLoading"
          class="btn"
          style="width: 100%"
          type="primary"
          size="large"
          @click="handleJoin"
        >
          加入
        </el-button>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>

<script setup>
import { joinMeeting } from '@/api';
import { TICKET } from '@/constants/key';

const rules = {
  title: [{ required: true, message: '请输入会议名称' }],
  meetingId: [{ required: true, message: '请输入会议ID' }],
  password: [{ min: 6, max: 6, message: '会议密码必须是6个字符' }],
};
const form = ref({
  title: '',
  meetingId: '',
  password: null,
});
const formRef = ref();
const btnLoading = ref(false);
const show = ref(false);
const router = useRouter();

async function handleJoin() {
  await formRef.value.validate();
  try {
    btnLoading.value = true;
    const { meetingId, password } = form.value;
    let _meetingId = meetingId;
    if (meetingId.includes('?')) {
      const i = meetingId.indexOf('?');
      const queryStr = meetingId.substring(i + 1);
      const query = new URLSearchParams(queryStr);
      const $meetingId = query.get('meetingId');
      if ($meetingId) {
        _meetingId = $meetingId;
      }
    }
    const __meetingId = _meetingId.replace(/-/g, '');
    const ticket = await joinMeeting({ meetingId: __meetingId, password });
    if (ticket) {
      $storage.set(TICKET, {
        meetingId: __meetingId,
        ticket,
      });
    }
    router.push(`/meeting/index?meetingId=${_meetingId}`);
  } finally {
    btnLoading.value = false;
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

.btn {
  width: 100%;
  height: 45px;
  //margin-top: 15px;
  background: #3f3f3f;
}
</style>
