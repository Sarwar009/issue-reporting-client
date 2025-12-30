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

  const noContent = () => {if(issues.length === 0) return <p>No issues found.</p>}

  return (
    <ProtectedRoute>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">My Issues</h1>
        {noContent()}
        <IssueCard key={issues._id} issue={issues} />
      </div>
    </ProtectedRoute>
  );
};

export default MyIssuesPage;