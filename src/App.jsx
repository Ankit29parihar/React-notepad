import React, { useState } from 'react';
import Layout from './components/Layout';
import NoteForm from './components/NoteForm';
import NotesList from './components/NotesList';

/**
 * App Component - Main application component
 * Manages note state and coordinates between components
 * 
 * State Management:
 * - title: Current note title being edited
 * - details: Current note details being edited
 * - notes: Array of all notes, newest first (unshift)
 */
const App = () => {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [notes, setNotes] = useState([]);

  /**
   * Handle adding a new note
   * Creates new note with title and details, adds to beginning of array
   * Clears form after submission
   */
  const handleAddNote = (e) => {
    e.preventDefault();

    if (!title.trim() || !details.trim()) {
      return;
    }

    // Create new note and add to beginning of array (recent first)
    setNotes((prevNotes) => [
      { title: title.trim(), details: details.trim() },
      ...prevNotes,
    ]);

    // Clear form inputs
    setTitle('');
    setDetails('');
  };

  /**
   * Handle deleting a note by index
   * Uses functional state update for better performance
   */
  const handleDeleteNote = (index) => {
    setNotes((prevNotes) => prevNotes.filter((_, i) => i !== index));
  };

  /**
   * Handle title input change
   */
  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  /**
   * Handle details textarea change
   */
  const handleDetailsChange = (e) => {
    setDetails(e.target.value);
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section - Sticky on desktop */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <NoteForm
              title={title}
              details={details}
              onTitleChange={handleTitleChange}
              onDetailsChange={handleDetailsChange}
              onSubmit={handleAddNote}
            />
          </div>
        </div>

        {/* Notes Display Section */}
        <div className="lg:col-span-2">
          <NotesList notes={notes} onDeleteNote={handleDeleteNote} />
        </div>
      </div>
    </Layout>
  );
};

export default App;
