<template>
  <h1>Task deleted</h1>
</template>
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
const tasks =
    JSON.parse(localStorage.getItem('tasks')) || []
const newTasks = tasks.filter(
    t => t.id != route.params.id
)
localStorage.setItem(
    'tasks',
    JSON.stringify(newTasks)
)
</script>