import { useEffect, useState } from 'react';
import axios from 'axios';
import StatusBadge from '@/components/StatusBadge';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardLayout from '@/components/DashboardLayout';

const AdminIssuesPage = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const response = await axios.get('http://localhost:5000/issues', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setIssues(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <h1 className="text-2xl font-bold mb-4">Admin Issues</h1>
        <div className="grid grid-cols-1 gap-4">
          {issues.map(issue => (
            <div key={issue._id} className="p-4 border rounded shadow">
              <h2 className="text-xl font-semibold">{issue.title}</h2>
              <p>{issue.description}</p>
              <StatusBadge status={issue.status} />
            </div>
          ))}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
};

export default AdminIssuesPage;