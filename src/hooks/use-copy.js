import ClipboardJS from 'clipboard';
import { onUnmounted } from 'vue';

/**
 * 复制文本
 */
export function useCopy(_class = '.im-copy-btn') {
  const clipboard = new ClipboardJS(_class);
  clipboard.on('success', (e) => {
    $message.success('已复制到剪切板！');
  });
  onUnmounted(() => {
    clipboard.destroy();
  });
}
