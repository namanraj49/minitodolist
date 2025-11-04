# To-Do List • React + Bootstrap (Vite)

A clean, responsive To-Do List web application built with React (Vite) and Bootstrap 5. It uses localStorage for data persistence, controlled components for forms, and React hooks. Toast notifications provide user feedback for actions.

## Features
- Add, edit, delete tasks
- Mark tasks completed/uncompleted
- Optional task descriptions
- Persistent tasks via `localStorage`
- Responsive UI with Bootstrap 5
- Toast notifications for actions
- Subtle animations for add/remove

## Tech Stack
- React 18 + Vite
- Bootstrap 5
- React Toastify

## Getting Started
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Folder Structure
```
src/
├── components/
│   ├── TaskInput.jsx         # Input form to add/edit tasks
│   ├── TaskList.jsx          # List of all tasks
│   ├── TaskItem.jsx          # Single task card with actions
│   ├── Header.jsx            # App header / title
│   └── Footer.jsx            # Simple footer
│
├── hooks/
│   └── useLocalStorage.js    # Custom hook to manage persistence
│
├── utils/
│   └── constants.js          # Reusable constants (keys, sample data)
│
├── App.jsx                   # Main layout & state management
├── main.jsx                  # Entry point
└── index.css                 # Global styles (imports Bootstrap)
```

## Notes
- This app stores data in the browser's `localStorage` under the key defined in `src/utils/constants.js`.
- To start with a clean slate, clear your site data in the browser DevTools.

## Screenshots
> Add your screenshots here if desired.

## License
MIT
