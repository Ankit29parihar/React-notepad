import React from 'react';
import NoteCard from './NoteCard';

/**
 * NotesList Component
 * Displays all notes in a responsive grid layout
 */
const NotesList = ({ notes, onDeleteNote }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          📌 Your Notes
        </h2>
        <span className="bg-blue-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
          {notes.length}
        </span>
      </div>

      {notes.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 dark:bg-slate-800 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600">
          <svg
            className="w-16 h-16 mx-auto text-slate-400 dark:text-slate-500 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4"
            />
          </svg>
          <p className="text-slate-600 dark:text-slate-400 text-lg font-medium">
            No notes yet
          </p>
          <p className="text-slate-500 dark:text-slate-500 text-sm mt-1">
            Create your first note to get started!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-max">
          {notes.map((note, idx) => (
            <NoteCard
              key={idx}
              note={note}
              index={idx}
              onDelete={onDeleteNote}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default NotesList;
