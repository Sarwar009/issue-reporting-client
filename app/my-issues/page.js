"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';
import IssueCard from '../../components/IssueCard';
import ProtectedRoute from '../../components/ProtectedRoute';
import useAuth from '../../hooks/useAuth';

const MyIssuesPage = () => {
  const { url } = useAuth();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const response = await axios.get(`${url}/issues/my`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setIssues(response.data);
      } catch (error) {
        console.error('Error fetching issues:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <ProtectedRoute>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">My Issues</h1>
        {issues.length === 0 ? (
          <p>No issues found.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {issues.map(issue => (
              <IssueCard key={issue._id} issue={issue} />
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
};

export default MyIssuesPage;