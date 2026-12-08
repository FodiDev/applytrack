import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

const DeleteInterviewModal = ({ interview, onClose, onDelete }) => {
  if (!interview) return null;

  const handleDelete = () => {
    onDelete(interview.id);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
            <AlertTriangle size={24} />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <h2 className="text-xl font-bold text-gray-900">Delete interview?</h2>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          Are you sure you want to delete the interview for{' '}
          <strong>{interview.position}</strong> at{' '}
          <strong>{interview.company}</strong>? This action cannot be undone.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Delete Interview
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteInterviewModal;
