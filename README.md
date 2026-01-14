# 📝 Kanban Board

![React](https://img.shields.io/badge/React-18-blue)
![License](https://img.shields.io/badge/License-MIT-green)

A simple Kanban Board built with **React**, supporting task creation, editing, deletion, search, moving tasks between columns, and persistence using **localStorage**.

---

## 📌 Table of Contents

- [Setup](#setup)
- [Features](#features)
- [Key Decisions](#key-decisions)
- [Improvements With More Time](#improvements-with-more-time)
- [Notes](#notes)

---

## 🚀 Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd <your-repo-folder>
``````
2. **Install dependencies**
``````
npm install
# or
yarn install
``````
3. **Run the app**

``````
npm start
# or
yarn start
``````
Open http://localhost:3000 in your browser.

**🛠 Features**
``````
- Add, edit, and delete tasks

- Move tasks between columns (To Do, In Progress, Done)

- Search tasks by title

- Persist tasks in localStorage (load on startup, save on change)

- Responsive and accessible UI

- User feedback via toast notifications
``````

## **💡 Key Decisions**
``````
- Component separation: Each major UI part (TaskCard, AddTaskForm, DeleteModal) is in its own file for readability and reusability.

- LocalStorage for persistence: Simple solution for a front-end only app, ensures tasks remain after page reloads.

- Toast notifications: Improves UX by giving immediate feedback on add, edit, and delete actions.

- State management with React hooks: useState and useEffect keep logic simple without introducing Redux.

- Search and filtering: Only filters tasks by title to keep it lightweight.
``````
## **⚡ Improvements With More Time**
``````
- Drag & Drop: Fully implement drag & drop for reordering tasks within columns using @dnd-kit.

- Backend integration: Save tasks to a server or database for multi-device sync.

- User authentication: Allow multiple users to manage their own boards.

- Task due dates and reminders: Add deadlines and notifications.

- Undo delete: Allow users to undo accidental task deletions.

- Better styling & animations: Improve UI/UX with subtle transitions and responsive design.

- Unit tests: Add tests for components and utility functions for maintainability.
``````

## **📝 Notes**
``````
This project is a front-end only prototype, designed to demonstrate React skills, state management, component design, and UX considerations.

Works on modern browsers with localStorage support.
``````
