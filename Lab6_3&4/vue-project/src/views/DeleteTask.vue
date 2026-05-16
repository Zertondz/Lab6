<template>
  <h1>Task deleted</h1>
</template>
<script setup>
import { useRoute } from 'vue-router'
import { useTasksStore } from '../stores/tasks'
const route = useRoute()
const store = useTasksStore()
store.deleteTask(route.params.id)
</script>