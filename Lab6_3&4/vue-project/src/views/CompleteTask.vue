<template>
  <h1>Task status has been changed</h1>
</template>
<script setup>
import { useRoute } from 'vue-router'
import { useTasksStore } from '../stores/tasks'
const route = useRoute()
const store = useTasksStore()
store.toggleTask(route.params.id)
</script>