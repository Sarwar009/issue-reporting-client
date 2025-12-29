"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import IssueCard from "../components/IssueCard";

export default function Home() {
  const { url, user } = useAuth();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const res = await axios.get(`${url}/issues`);
        setIssues(res.data);
        console.log(res.data);
        
      } catch (err) {
        console.error("Error fetching issues:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  
  if (loading) return <div>Loading...</div>;
  console.log(user, 'user');

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Welcome</h1>
      <IssueCard issue={issues} />
    </div>
  );
}
