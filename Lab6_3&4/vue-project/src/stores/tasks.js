import { defineStore } from 'pinia'
export const useTasksStore = defineStore('tasks', {
    state: () => ({
        tasks: JSON.parse(localStorage.getItem('tasks')) || []
    }),
    actions: {
        save() {
            localStorage.setItem(
                'tasks',
                JSON.stringify(this.tasks)
            )
        },
        addTask(title) {
            this.tasks.push({
                id: Date.now(),
                title,
                completed: false
            })
            this.save()
        },
        deleteTask(id) {
            this.tasks = this.tasks.filter(
                t => t.id != id
            )
            this.save()
        },
        toggleTask(id) {
            const task = this.tasks.find(
                t => t.id == id
            )
            if (task) {
                task.completed = !task.completed
            }
            this.save()
        }
    }
})