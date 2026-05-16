<template>
  <Teleport to="body">
    <div v-if="show" class="overlay">
      <div class="popup">
        <slot></slot>
      </div>
    </div>
  </Teleport>
</template>
<script setup>
defineProps({
  show: Boolean
})
</script>
<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}
.popup {
  background: white;
  padding: 20px;
  min-width: 250px;
}
</style>