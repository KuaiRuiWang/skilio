import {
  ElButton,
  ElButtonGroup,
  ElCheckbox,
  ElCheckboxButton,
  ElCheckboxGroup,
  ElDrawer,
  ElDropdown,
  ElDropdownItem,
  ElDropdownMenu,
  ElEmpty,
  ElForm,
  ElFormItem,
  ElIcon,
  ElImage,
  ElTabs,
  ElTabPane,
  ElInput,
  ElPopconfirm,
  ElPopover,
  ElSwitch,
  ElTooltip,
  ElMessageBox,
  ElNotification,
  ElDialog,
} from 'element-plus';
import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import ElMessage from '../components/message';

const components = [
  ElButton,
  ElButtonGroup,
  ElCheckbox,
  ElCheckboxButton,
  ElCheckboxGroup,
  ElDrawer,
  ElDropdown,
  ElDropdownItem,
  ElDropdownMenu,
  ElEmpty,
  ElForm,
  ElFormItem,
  ElIcon,
  ElTabs,
  ElTabPane,
  ElImage,
  ElInput,
  ElPopconfirm,
  ElPopover,
  ElSwitch,
  ElTooltip,
  ElMessageBox,
  ElNotification,
  ElDialog,
  ElMessage,
];

// ElInput
const ElInputProps = ElInput.props;
ElInputProps.clearable = { type: Boolean, default: true };
ElInputProps.placeholder = { type: String, default: '请输入' };
ElInputProps.maxlength = { type: Number, default: 50 };

// ElDialog
const ElDialogProps = ElDialog.props;
ElDialogProps.closeOnClickModal = { type: Boolean, default: false };
ElDialogProps.width = { type: String, default: '850px' };

// ElDrawer
const ElDrawerProps = ElDrawer.props;
ElDrawerProps.closeOnClickModal = { type: Boolean, default: false };
ElDrawerProps.size = { type: String, default: '400px' };

export function setup(app) {
  // 全局注册组件
  components.forEach((component) => {
    app.use(component);
  });
  // 全局注册Icon
  for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component);
  }
  // 全局挂载
  if (window) {
    window.$notify = ElNotification;
    window.$confirm = (message, title, options) => {
      if (!options.closeOnClickModal) {
        options.closeOnClickModal = false;
      }
      options.lockScroll = false;
      // options.buttonSize = 'default'
      return ElMessageBox.confirm(message, title, options);
    };
    window.$alert = (message, title, options) => {
      if (options) {
        options.lockScroll = false;
      }
      return ElMessageBox.alert(message, title, options);
    };
  }
}
