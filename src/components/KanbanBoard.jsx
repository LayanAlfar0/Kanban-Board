import React, { useEffect, useState } from 'react';
import { Search, Plus } from 'lucide-react';

import TaskCard from './TaskCard';
import AddTaskForm from './AddTaskForm';
import DeleteModal from './DeleteModal';
import { toast } from 'react-toastify';
import '../../src/css/KanbanBoard.css';

const STORAGE_KEY = 'kanban-tasks';

const COLUMNS = {
    todo: { id: 'todo', title: 'To Do', color: 'todo' },
    in_progress: { id: 'in_progress', title: 'In Progress', color: 'in-progress' },
    done: { id: 'done', title: 'Done', color: 'done' }
};

// localStorage helpers
const loadTasks = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
};

const saveTasks = (tasks) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch { }
};

export default function KanbanBoard() {
    const [tasks, setTasks] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddingTask, setIsAddingTask] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [isInitialized, setIsInitialized] = useState(false);

    // load tasks
    useEffect(() => {
        const storedTasks = loadTasks();
        setTasks(storedTasks);
        setIsInitialized(true);
    }, []);

    // save tasks
    useEffect(() => {
        if (!isInitialized) return;
        saveTasks(tasks);
    }, [tasks, isInitialized]);


    const addTask = (data) => {
        const newTask = {
            id: `task-${Date.now()}-${Math.random().toString(36).slice(2)}`,
            title: data.title,
            description: data.description || '',
            status: 'todo',
            createdAt: new Date().toISOString()
        };

        setTasks((prev) => [...prev, newTask]);
        setIsAddingTask(false);
    };



    const editTask = (id, updates) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, ...updates } : task
            )
        );

        toast.success('Task updated successfully ');
    };


    const deleteTask = (id) => {
        const task = tasks.find((t) => t.id === id);
        setDeleteConfirm(task);
    };

    const confirmDelete = () => {
        if (!deleteConfirm) return;
        setTasks((prev) =>
            prev.filter((t) => t.id !== deleteConfirm.id)
        );
        setDeleteConfirm(null);
    };

    const moveTask = (id, direction) => {
        const statusOrder = ['todo', 'in_progress', 'done'];
        const task = tasks.find((t) => t.id === id);
        if (!task) return;

        const index = statusOrder.indexOf(task.status);
        const newIndex =
            direction === 'left' ? index - 1 : index + 1;

        if (newIndex < 0 || newIndex >= statusOrder.length) return;

        setTasks((prev) =>
            prev.map((t) =>
                t.id === id
                    ? { ...t, status: statusOrder[newIndex] }
                    : t
            )
        );
    };

    // filtering
    const filteredTasks = tasks.filter((task) =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const tasksByStatus = Object.keys(COLUMNS).reduce((acc, status) => {
        acc[status] = filteredTasks.filter(
            (task) => task.status === status
        );
        return acc;
    }, {});

    return (
        <div className="kanban-container">
            <div className="kanban-wrapper">

                {/* Header */}
                <div className="header">
                    <h1>Kanban Board</h1>

                    <div className="controls">
                        <div className="search-box">
                            <Search size={20} />
                            <input
                                type="text"
                                placeholder="Search tasks..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <button
                            className="btn btn-primary"
                            onClick={() => setIsAddingTask(true)}
                        >
                            <Plus size={20} /> Add Task
                        </button>
                    </div>

                    {isAddingTask && (
                        <AddTaskForm
                            onAdd={addTask}
                            onCancel={() => setIsAddingTask(false)}
                        />
                    )}
                </div>

                {/* Columns */}
                <div className="columns-container">
                    {Object.values(COLUMNS).map((column, index) => (
                        <div key={column.id} className="column">
                            <div className={`column-header ${column.color}`}>
                                <h2>
                                    {column.title}
                                    <span className="task-count">
                                        {tasksByStatus[column.id].length}
                                    </span>
                                </h2>
                            </div>

                            <div className="column-content">
                                {tasksByStatus[column.id].length === 0 ? (
                                    <div className="empty-state">
                                        No tasks in this column
                                    </div>
                                ) : (
                                    tasksByStatus[column.id].map((task) => (
                                        <TaskCard
                                            key={task.id}
                                            task={task}
                                            onEdit={editTask}
                                            onDelete={deleteTask}
                                            onMove={moveTask}
                                            canMoveLeft={index > 0}
                                            canMoveRight={index < 2}
                                        />
                                    ))
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {tasks.length === 0 && !isAddingTask && (
                    <div className="no-tasks">
                        No tasks yet. Create your first task!
                    </div>
                )}

                {searchQuery && filteredTasks.length === 0 && tasks.length > 0 && (
                    <div className="no-results">
                        No tasks found for "{searchQuery}"
                    </div>
                )}
            </div>

            {deleteConfirm && (
                <DeleteModal
                    task={deleteConfirm}
                    onConfirm={confirmDelete}
                    onCancel={() => setDeleteConfirm(null)}
                />
            )}
        </div>
    );
}
