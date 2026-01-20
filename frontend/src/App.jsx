import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AddStudentForm from './components/AddStudentForm';
import StudentList from './components/StudentList';
import Loader from './components/Loader';
import { getStudents } from './services/api';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError('Failed to fetch students. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <AddStudentForm onStudentAdded={fetchStudents} />
        {loading ? (
          <Loader />
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : (
          <StudentList students={students} onStudentDeleted={fetchStudents} />
        )}
      </main>

      {/* New Footer with Copyright */}
      <footer className="footer">
  <p>© {new Date().getFullYear()} Francis Victor Masanja</p>
</footer>
    </div>
  );
}

export default App;