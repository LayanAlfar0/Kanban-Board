import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from 'react-toastify';

export default function AddTaskForm({ onAdd, onCancel }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [titleError, setTitleError] = useState('');

    const handleSubmit = () => {
        if (!title.trim()) {
            setTitleError('Title is required');
            toast.error('Please enter a task title');
            return;
        }

        onAdd({
            title: title.trim(),
            description: description.trim()
        });

        toast.success('Task added successfully');

        setTitle('');
        setDescription('');
        setTitleError('');
    };

    return (
        <div className="add-task-form">
            <h3>Add New Task</h3>

            <div className="form-group">
                <label>Title *</label>
                <input
                    value={title}
                    onChange={(e) => {
                        setTitle(e.target.value);
                        setTitleError('');
                    }}
                    autoFocus
                />
                {titleError && <p className="error-message">{titleError}</p>}
            </div>

            <div className="form-group">
                <label>Description</label>
                <textarea
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <div className="button-group">
                <button className="btn btn-primary" onClick={handleSubmit}>
                    <Plus size={18} /> Add Task
                </button>
                <button className="btn btn-secondary" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </div>
    );
}
