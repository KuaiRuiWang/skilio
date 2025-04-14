import { login, getCode } from '@/api';
import { ACCESS_TOKEN } from '@/constants/key';

export function useLogin() {
  const loading = ref(false);
  const codeImg = ref(''); // 图形验证码
  const formRef = ref();
  const form = ref({
    username: null,
    password: null,
    code: null,
    uuid: null,
  });
  const rules = {
    username: [{ required: true, message: '请输入账号', trigger: 'change' }],
    password: [{ required: true, message: '请输入密码', trigger: 'change' }],
    code: [{ required: true, message: '请输入验证码', trigger: 'change' }],
    mobile: [
      { required: true, message: '请输入手机号', trigger: 'change' },
      {
        pattern: /^1[0-9]{10}$/,
        message: '手机号码格式不正确，请重新输入',
        trigger: 'submit',
      },
    ],
  };

  const router = useRouter();

  async function loadCode() {
    const { img, key } = await getCode();
    form.value.uuid = key;
    codeImg.value = img;
  }

  async function handlePasswordLogin() {
    validateForm(async () => {
      loading.value = true;
      const { username, password, code, uuid } = form.value;
      try {
        const res = await login({
          userName: username?.trim(),
          password,
          code,
          key: uuid,
        });
        router.replace('/');
        loading.value = false;
        $storage.set(ACCESS_TOKEN, res);
      } catch (e) {
        loadCode();
      } finally {
        loading.value = false;
      }
    });
  }

  function validateForm(callback) {
    formRef.value.validate((valid) => {
      if (valid) {
        callback();
      }
    });
  }

  return {
    form,
    codeImg,
    formRef,
    rules,
    loading,
    loadCode,
    handlePasswordLogin,
  };
}
