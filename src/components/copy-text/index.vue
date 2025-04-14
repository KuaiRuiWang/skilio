<template>
  <div class="copy-wrap pointer">
    <slot v-if="$slots.default"></slot>
    <span v-else>{{ text }}</span>
    <svg-icon class="im-copy-btn" name="icon-copy" color="#fff" :data-clipboard-text="text" />
  </div>
</template>

<script setup>
const props = defineProps({
  text: {
    type: [String, Number],
    default: '',
  },
});
</script>

<style scoped lang="scss">
.copy-wrap {
  .im-copy-btn {
    color: $--primary-color;
    visibility: hidden;
    margin-left: 3px;
  }

  &:hover {
    .im-copy-btn {
      visibility: visible;
      cursor: pointer;
    }
  }
}
</style>
