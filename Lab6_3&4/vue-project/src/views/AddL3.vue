<template>
  <div>
    <h1>Add Task</h1>
    <input
        v-model="title"
        placeholder="Task"
    />
    <button @click="addTask">
      Add
    </button>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const title = ref('')
const router = useRouter()
const addTask = () => {
  if (!title.value) return
  const tasks =
      JSON.parse(localStorage.getItem('tasks')) || []
  const newTask = {
    id: Date.now(),
    title: title.value,
    completed: false
  }
  tasks.push(newTask)
  localStorage.setItem(
      'tasks',
      JSON.stringify(tasks)
  )
  router.push('/')
}
</script>