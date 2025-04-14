import Message from './Message.vue';

import { createVNode, render } from 'vue';
import { instances } from './instance';

let id = 1;
const message = (options) => {
  const userOnClose = options.onClose;
  const container = document.createElement('div');
  const props = {
    ...mergeOption(options),
    id,
    onDestroy: () => {
      render(null, container);
    },
    onClose: () => {
      userOnClose?.();
      closeMessage(instance.id);
    },
  };
  const vnode = createVNode(Message, { ...props });
  render(vnode, container);
  document.body.append(container.firstChild);
  const instance = {
    id,
    vm: vnode.component,
  };
  instances.push(instance);
  id++;
};

function closeMessage(id) {
  const index = instances.findIndex((item) => item.id === id);
  const item = instances[index];
  item.vm.exposed?.close();
  instances.splice(index, 1);
}

const types = ['success', 'warning', 'error', 'info'];

types.forEach((type) => {
  message[type] = (d) => {
    const dataType = typeof d;
    if (dataType === 'string') {
      message({ message: d, type });
    } else if (dataType === 'object') {
      message({ type, ...d });
    }
  };
});

const defaultOptions = {
  message: '',
  type: null,
  zIndex: 10000,
  duration: 3000,
};

const mergeOption = (data) => {
  const dataType = typeof data;
  if (dataType === 'string') {
    return { ...defaultOptions, message: data };
  } else if (dataType === 'object') {
    return { ...defaultOptions, ...data };
  } else {
    return { ...defaultOptions };
  }
};

message.install = (app) => {
  app.config.globalProperties.$message = message;
  if (window) {
    window.$message = message;
  }
};

export default message;
