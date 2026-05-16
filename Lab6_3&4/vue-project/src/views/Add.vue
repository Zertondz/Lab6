<template>
  <div>
    <h1>Add Task</h1>
    <input v-model="title" />
    <button @click="addTask">
      Add
    </button>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTasksStore } from '../stores/tasks'
const title = ref('')
const router = useRouter()
const store = useTasksStore()
const addTask = () => {
  if (!title.value) return
  store.addTask(title.value)
  router.push('/')
}
</script>