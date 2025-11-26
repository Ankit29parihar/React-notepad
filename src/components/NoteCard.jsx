import React from 'react';

/**
 * NoteCard Component
 * Displays individual note with delete functionality
 */
const NoteCard = ({ note, index, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      onDelete(index);
    }
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-700 dark:to-slate-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col group border border-amber-100 dark:border-slate-600">
      {/* Header with delete button */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-5 py-4 flex justify-between items-start gap-3">
        <h3 className="text-lg font-bold text-white leading-tight flex-1 line-clamp-2">
          {note.title}
        </h3>
        <button
          onClick={handleDelete}
          className="flex-shrink-0 bg-red-500 hover:bg-red-600 text-white rounded-lg p-2 transition-all duration-200 opacity-90 hover:opacity-100 active:scale-95"
          title="Delete note"
          aria-label="Delete note"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 overflow-hidden flex flex-col">
        <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed line-clamp-6 whitespace-pre-wrap break-words">
          {note.details}
        </p>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Created just now
        </p>
      </div>
    </div>
  );
};

export default NoteCard;
