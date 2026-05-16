<template>
  <div>
    <h1>Todo List</h1>
    <div
        v-for="task in tasks"
        :key="task.id"
        class="task"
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
const tasks = JSON.parse(localStorage.getItem('tasks')) || []
</script>
<style scoped>
.task {
  margin-bottom: 10px;
}
.done {
  text-decoration: line-through;
}
</style>