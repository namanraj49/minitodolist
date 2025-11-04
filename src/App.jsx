// Main application: manages tasks state, persistence, and renders UI
import React, { useMemo, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Header from './components/Header.jsx'
import TaskInput from './components/TaskInput.jsx'
import TaskList from './components/TaskList.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
import { STORAGE_KEYS, SAMPLE_TASKS } from './utils/constants.js'

export default function App() {
  // Persist tasks in localStorage with a custom hook
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEYS.tasks, SAMPLE_TASKS)
  const [editingId, setEditingId] = useState(null)

  // Compute the task being edited (if any)
  const editingTask = useMemo(() => tasks.find(t => t.id === editingId) || null, [tasks, editingId])

  // Add a new task
  const handleAdd = (task) => {
    const newTask = { ...task, id: crypto.randomUUID(), completed: false, createdAt: Date.now() }
    setTasks([newTask, ...tasks])
    toast.success('Task added successfully ✅')
  }

  // Update an existing task
  const handleUpdate = (updated) => {
    setTasks(tasks.map(t => (t.id === updated.id ? { ...t, ...updated } : t)))
    setEditingId(null)
    toast.info('Task updated ✏️')
  }

  // Delete task
  const handleDelete = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
    if (editingId === id) setEditingId(null)
    toast.warn('Task deleted 🗑️')
  }

  // Toggle completion
  const handleToggle = (id) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Header />

      <main className="container py-4 flex-grow-1">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <TaskInput
              key={editingTask ? editingTask.id : 'new'}
              onAdd={handleAdd}
              onUpdate={handleUpdate}
              editingTask={editingTask}
              onCancelEdit={() => setEditingId(null)}
            />

            <TaskList
              tasks={tasks}
              onToggle={handleToggle}
              onEdit={setEditingId}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </main>
      
      {/* Toast container for user feedback */}
      <ToastContainer position="top-right" autoClose={1800} hideProgressBar theme="colored" />
    </div>
  )
}
