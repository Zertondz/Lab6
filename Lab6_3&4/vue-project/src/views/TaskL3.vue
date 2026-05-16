<template>
  <div v-if="task">
    <h1>Task</h1>
    <p>ID: {{ task.id }}</p>
    <p>Title: {{ task.title }}</p>
    <p>
      Status:
      {{ task.completed ? 'Completed' : 'Not completed' }}
    </p>
  </div>
</template>
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
const tasks =
    JSON.parse(localStorage.getItem('tasks')) || []
const task = tasks.find(
    t => t.id == route.params.id
)
</script>