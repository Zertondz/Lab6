<template>
  <div class="todo">
    <input
        type="checkbox"
        :checked="todo.completed"
        @change="$emit('toggle', todo)"
    />
    <span :class="{ done: todo.completed }">
      {{ todo.title }}
    </span>
    <button @click="$emit('remove', todo)">
      Delete
    </button>
  </div>
</template>
<script setup>
defineProps({
  todo: Object
})
defineEmits(['toggle', 'remove'])
</script>
<style scoped>
.todo {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}
.done {
  text-decoration: line-through;
}
</style>