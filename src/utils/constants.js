// Reusable constants (storage keys, sample data)
export const STORAGE_KEYS = {
  tasks: 'todo_tasks_v1',
}

export const SAMPLE_TASKS = [
  {
    id: 't-1',
    title: 'Welcome to your To-Do List I Have Completed The Task',
    description: 'Edit or delete this task, or add your own!',
    completed: false,
    createdAt: Date.now() - 1000 * 60 * 60,
  },

]
