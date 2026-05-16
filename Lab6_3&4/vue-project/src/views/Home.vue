<template>
  <div>
    <h1>Todo List</h1>
    <div
        v-for="task in store.tasks"
        :key="task.id"
    >
      <span :class="{ done: task.completed }">
        {{ task.title }}
      </span>
      <RouterLink :to="`/task/${task.id}`">
        Open
      </RouterLink>
      <RouterLink :to="`/task/${task.id}/complete`">
        Complete
      </RouterLink>
      <RouterLink :to="`/task/${task.id}/delete`">
        Delete
      </RouterLink>
    </div>
  </div>
</template>
<script setup>
import { useTasksStore } from '../stores/tasks'
const store = useTasksStore()
</script>
<style scoped>
.done {
  text-decoration: line-through;
}
</style>