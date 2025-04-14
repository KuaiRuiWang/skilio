<!--
 * @Author: 表情按钮
 * @Date: 11/4/2024 11:27
 * @Description: EmojiButton
-->
<template>
  <div class="emoji-wrapper">
    <div class="btn" @click.stop="handleOpen">
      <svg-icon name="icon-emoji" color="#fff"></svg-icon>
    </div>
    <div class="dialog" :style="{ height: showDialog ? '300px' : 0 }">
      <div class="body">
        <div class="item" v-for="emoji in emojiList" @click.stop="handleSelect(emoji)">{{ emoji }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import emojiList from '@/constants/emoji';

const showDialog = ref(false);

function handleOpen() {
  if (showDialog.value) {
    showDialog.value = false;
  } else {
    showDialog.value = true;
    document.body.addEventListener(
      'click',
      () => {
        showDialog.value = false;
      },
      {
        once: true,
      },
    );
  }
}

const emit = defineEmits(['change']);
function handleSelect(emoji) {
  // showDialog.value = false;
  emit('change', emoji);
}
</script>

<style scoped lang="scss">
.emoji-wrapper {
  position: relative;

  .dialog {
    position: absolute;
    bottom: 65px;
    width: 336px;
    left: 0;
    background: #1e1f20;
    border-radius: 8px;
    overflow-y: auto;
    overflow-x: hidden;
    transition: height 0.5s;

    &::-webkit-scrollbar-thumb {
      background: rgba(102, 102, 102, 0.4); // 滑块颜色
    }

    .body {
      padding: 5px;
      display: flex;
      flex-wrap: wrap;

      .item {
        text-align: center;
        width: 40px;
        padding: 5px 0;
        //border: 1px dashed white;
        cursor: pointer;
        font-size: 22px;
        transition: transform 0.5s;

        &:hover {
          transform: scale(1.1);
        }
      }
    }
  }
}

.btn {
  background: #343537;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  font-size: 26px;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }

  &.act {
    background: #a8c7fa;
  }
}
</style>
