import React from 'react';
import { toast } from 'react-toastify';

export default function DeleteModal({ task, onConfirm, onCancel }) {

    const handleConfirm = () => {
        onConfirm();
        toast.success(`Task "${task.title}" deleted successfully `);
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h3>Confirm Delete</h3>
                <p>
                    Are you sure you want to delete "{task.title}"?
                </p>

                <div className="button-group">
                    <button className="btn btn-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                    <button className="btn btn-danger" onClick={handleConfirm}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
