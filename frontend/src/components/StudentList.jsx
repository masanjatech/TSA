import { useState } from 'react';
import { deleteStudent } from '../services/api';
import Loader from './Loader';

function StudentList({ students, onStudentDeleted }) {
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState(null);

  const handleDelete = async (id, name) => {
    // Show confirmation dialog with student's name
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${name}"? This action cannot be undone.`
    );

    if (!confirmDelete) {
      return; // User cancelled deletion
    }

    setDeletingId(id);
    setError(null);

    try {
      await deleteStudent(id);
      onStudentDeleted(); // Refresh the list
    } catch (err) {
      setError('Failed to delete student. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  if (students.length === 0) {
    return <div className="empty-state">No students added yet</div>;
  }

  return (
    <div className="student-list-container">
      {/* New heading */}
      <h2 className="student-list-heading">Registered Students</h2>

      <div className="student-list">
        {students.map((student) => (
          <div key={student.id} className="student-card">
            <div className="student-info">
              <h3>{student.name}</h3>
              <p>{student.email}</p>
            </div>
            <button
              className="delete-button"
              onClick={() => handleDelete(student.id, student.name)}
              disabled={deletingId === student.id}
            >
              {deletingId === student.id ? <Loader /> : 'Delete'}
            </button>
          </div>
        ))}
      </div>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default StudentList;