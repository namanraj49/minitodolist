// TaskList: renders a list of TaskItem components
import React from 'react'
import TaskItem from './TaskItem.jsx'

export default function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  if (!tasks.length) {
    return (
      <div className="text-center text-secondary py-5">
        <p className="mb-0">No tasks yet. Add your first task above!</p>
      </div>
    )
  }

  return (
    <div className="d-flex flex-column gap-3">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={() => onToggle(task.id)}
          onEdit={() => onEdit(task.id)}
          onDelete={() => onDelete(task.id)}
        />
      ))}
    </div>
  )
}
