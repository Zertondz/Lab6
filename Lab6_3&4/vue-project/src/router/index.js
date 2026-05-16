import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Add from '../views/Add.vue'
import Task from '../views/Task.vue'
import DeleteTask from '../views/DeleteTask.vue'
import CompleteTask from '../views/CompleteTask.vue'
import About from '../views/About.vue'
const routes = [
    {
        path: '/',
        component: Home
    },
    {
        path: '/add',
        component: Add
    },
    {
        path: '/task/:id',
        component: Task
    },
    {
        path: '/task/:id/delete',
        component: DeleteTask
    },
    {
        path: '/task/:id/complete',
        component: CompleteTask
    },
    {
        path: '/about',
        component: About
    }
]
const router = createRouter({
    history: createWebHistory(),
    routes
})
export default router