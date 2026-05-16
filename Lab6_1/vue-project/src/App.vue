<template>
  <div class="container">
    <h1>Todo List</h1>
    <div class="form">
      <input
          v-model="newTodo"
          placeholder="New task"
          @keyup.enter="addTodo"
      />
      <button @click="addTodo">
        Add
      </button>
    </div>
    <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggle="toggleTodo"
        @remove="openDeletePopup"
    />
    <Popup :show="showPopup">
      <h3>Delete task?</h3>
      <div class="popup-buttons">
        <button @click="deleteTodo">
          Yes
        </button>
        <button @click="showPopup = false">
          No
        </button>
      </div>
    </Popup>
  </div>
</template>
<script setup>
import { ref, onMounted, watch } from 'vue'
import TodoItem from './components/Todoitem.vue'
import Popup from './components/Popup.vue'
const API_URL = 'https://jsonplaceholder.typicode.com/todos'
const todos = ref([])
const newTodo = ref('')
const showPopup = ref(false)
const todoToDelete = ref(null)
onMounted(() => {
  const saved = localStorage.getItem('todos')
  if (saved) {
    todos.value = JSON.parse(saved)
  }
})
watch(
    todos,
    (value) => {
      localStorage.setItem('todos', JSON.stringify(value))
    },
    { deep: true }
)
const addTodo = async () => {
  if (!newTodo.value.trim()) return
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      userId: 1,
      title: newTodo.value,
      completed: false
    })
  })
  if (!response.ok) return
  const data = await response.json()
  todos.value.push({
    id: Date.now(),
    title: data.title,
    completed: data.completed
  })
  newTodo.value = ''
}
const toggleTodo = async (todo) => {
  const response = await fetch(`${API_URL}/${todo.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      ...todo,
      completed: !todo.completed
    })
  })
  if (!response.ok) return
  todo.completed = !todo.completed
}
const openDeletePopup = (todo) => {
  todoToDelete.value = todo
  showPopup.value = true
}
const deleteTodo = async () => {
  const todo = todoToDelete.value
  const response = await fetch(`${API_URL}/${todo.id}`, {
    method: 'DELETE'
  })
  if (!response.ok) return
  todos.value = todos.value.filter(t => t.id !== todo.id)
  showPopup.value = false
  todoToDelete.value = null
}
</script>
<style scoped>
.container {
  max-width: 500px;
  margin: 30px auto;
  font-family: Arial;
}
.form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
input {
  padding: 5px;
}
button {
  padding: 5px 10px;
}
.popup-buttons {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}
</style>