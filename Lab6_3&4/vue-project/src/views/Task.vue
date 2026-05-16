<template>
  <div v-if="task">
    <h1>Task</h1>
    <p>{{ task.title }}</p>
    <p>
      {{ task.completed ? 'Completed' : 'Not completed' }}
    </p>
  </div>
</template>
<script setup>
import { useRoute } from 'vue-router'
import { useTasksStore } from '../stores/tasks'
const route = useRoute()
const store = useTasksStore()
const task = store.tasks.find(
    t => t.id == route.params.id
)
</script>