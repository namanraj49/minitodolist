// TaskInput: controlled form for adding and editing tasks
import React, { useEffect, useState } from 'react'

export default function TaskInput({ onAdd, onUpdate, editingTask, onCancelEdit }) {
  // Local controlled state
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  // Load editing task into form if present
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || '')
      setDescription(editingTask.description || '')
    } else {
      setTitle('')
      setDescription('')
    }
  }, [editingTask])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    const payload = {
      title: title.trim(),
      description: description.trim(),
    }

    if (editingTask) {
      onUpdate({ ...editingTask, ...payload })
    } else {
      onAdd(payload)
    }

    // Clear when adding new (editing reset handled by App)
    if (!editingTask) {
      setTitle('')
      setDescription('')
    }
  }

  return (
    <section className="mb-4">
      <div className="card shadow-sm hoverable task-form-card">
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-2 align-items-end">
            <div className="col-12 col-md-5">
              <label htmlFor="title" className="form-label">Title</label>
              <input
                id="title"
                className="form-control"
                type="text"
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="col-12 col-md-5 mb-3 mb-md-0">
              <label htmlFor="description" className="form-label">Description</label>
              <textarea
                id="description"
                className="form-control textarea-compact"
                rows={1}
                placeholder="Add details..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            <div className="col-12 col-md-2 d-grid gap-2">
              <button type="submit" className={`btn ${editingTask ? 'btn-warning' : 'btn-primary'}`}>
                {editingTask ? 'Update' : 'Add Task'}
              </button>
              {editingTask && (
                <button type="button" className="btn btn-outline-secondary" onClick={onCancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
