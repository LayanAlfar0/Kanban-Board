import React, { useState } from 'react';
import {
    Edit2,
    Trash2,
    X,
    ChevronLeft,
    ChevronRight,
    Check
} from 'lucide-react';

export default function TaskCard({
    task,
    onEdit,
    onDelete,
    onMove,
    canMoveLeft,
    canMoveRight
}) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editDescription, setEditDescription] = useState(task.description || '');
    const [titleError, setTitleError] = useState('');

    const handleSave = () => {
        const trimmedTitle = editTitle.trim();
        if (!trimmedTitle) {
            setTitleError('Title is required');
            return;
        }

        onEdit(task.id, {
            title: trimmedTitle,
            description: editDescription.trim()
        });

        setIsEditing(false);
        setTitleError('');
    };

    const handleCancel = () => {
        setEditTitle(task.title);
        setEditDescription(task.description || '');
        setTitleError('');
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="task-card editing">
                <div className="form-group">
                    <label>Title *</label>
                    <input
                        value={editTitle}
                        onChange={(e) => {
                            setEditTitle(e.target.value);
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
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                    />
                </div>

                <div className="button-group">
                    <button className="btn btn-save" onClick={handleSave}>
                        <Check size={16} /> Save
                    </button>
                    <button className="btn btn-cancel" onClick={handleCancel}>
                        <X size={16} /> Cancel
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="task-card">
            <div className="task-content">
                <h3>{task.title}</h3>
                {task.description && <p>{task.description}</p>}
                <p className="task-date">
                    Created: {new Date(task.createdAt).toLocaleDateString()}
                </p>
            </div>

            <div className="task-actions">
                <div className="moves">
                    {canMoveLeft && (
                        <button className="btn btn-move" onClick={() => onMove(task.id, 'left')}>
                            <ChevronLeft size={14} /> Left
                        </button>
                    )}

                    {canMoveRight && (
                        <button className="btn btn-move" onClick={() => onMove(task.id, 'right')}>
                            Right <ChevronRight size={14} />
                        </button>
                    )}
                </div>
                <div className="buttons">
                    <button className="btn btn-edit" onClick={() => setIsEditing(true)}>
                        <Edit2 size={14} /> Edit
                    </button>

                    <button className="btn btn-delete" onClick={() => onDelete(task.id)}>
                        <Trash2 size={14} /> Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
