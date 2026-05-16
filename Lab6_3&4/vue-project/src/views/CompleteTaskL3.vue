<template>
  <h1>Task status has been changed</h1>
</template>
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
const tasks =
    JSON.parse(localStorage.getItem('tasks')) || []
const task = tasks.find(
    t => t.id == route.params.id
)
if (task) {
  task.completed = !task.completed
}
localStorage.setItem(
    'tasks',
    JSON.stringify(tasks)
)
</script>