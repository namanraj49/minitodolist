// TaskItem: single task card with actions
import React from 'react'

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <article className={`card task-card shadow-sm hoverable fade-in ${task.completed ? 'task-completed' : ''}`}>
      <div className="card-body d-flex gap-3 align-items-start">
        <div className="form-check mt-1 checkbox-lg">
          <input
            className="form-check-input"
            type="checkbox"
            checked={task.completed}
            onChange={onToggle}
            id={`complete-${task.id}`}
          />
        </div>

        <div className="flex-grow-1">
          <h2 className="h6 card-title mb-1">{task.title}</h2>
          {task.description && (
            <p className="card-text mb-2">{task.description}</p>
          )}
          <div className="d-flex align-items-center gap-2">
            {task.completed ? (
              <span className="badge text-bg-success">Completed</span>
            ) : (
              <span className="badge text-bg-secondary">Pending</span>
            )}
            <small className="text-secondary">
              {new Date(task.createdAt).toLocaleString()}
            </small>
          </div>
        </div>

        <div className="d-flex align-items-center gap-2" role="group" style={{minWidth:'140px'}}>
          <button className="btn btn-warning btn-sm w-50" onClick={onEdit} title="Edit task">
            Edit
          </button>
          <button className="btn btn-danger btn-sm w-50" onClick={onDelete} title="Delete task">
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}
