// Header component: simple brand header
import React from 'react'

export default function Header() {
  return (
    <header className="border-bottom bg-white sticky-top header-blur">
      <div className="container py-3 d-flex align-items-center justify-content-between">
        <h1 className="h4 m-0">To-Do List</h1>
        <span className="badge bg-primary-subtle text-primary-emphasis rounded-pill px-3 py-2">Naman</span>
      </div>
    </header>
  )
}
