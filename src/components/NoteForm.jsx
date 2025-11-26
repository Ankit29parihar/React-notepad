import React from 'react';

/**
 * NoteForm Component
 * Handles adding new notes with title and details
 */
const NoteForm = ({ title, details, onTitleChange, onDetailsChange, onSubmit }) => {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 space-y-6"
    >
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
        ✏️ Create New Note
      </h2>

      {/* Title Input */}
      <div className="space-y-2">
        <label
          htmlFor="title"
          className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
        >
          Note Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={onTitleChange}
          placeholder="Enter a catchy title..."
          maxLength={50}
          className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 transition-all"
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {title.length}/50
        </p>
      </div>

      {/* Details TextArea */}
      <div className="space-y-2">
        <label
          htmlFor="details"
          className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
        >
          Note Details
        </label>
        <textarea
          id="details"
          value={details}
          onChange={onDetailsChange}
          placeholder="Write your thoughts, ideas, or important information here..."
          maxLength={500}
          rows={8}
          className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 transition-all resize-none"
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {details.length}/500
        </p>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!title.trim() || !details.trim()}
        className="w-full py-3 px-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-slate-400 disabled:to-slate-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg"
      >
        Add Note
      </button>
    </form>
  );
};

export default NoteForm;
