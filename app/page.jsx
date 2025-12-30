"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import Hero from "../components/Hero";
import Category from "../components/Category";
import LatestIssues from "../components/LatestIssues";
import RecentSolved from "../components/RecentSolved";
import LoadingSpinner from "../components/LoadingSpinner";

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

  
  if (loading) return <LoadingSpinner />;
  console.log(user, 'user');

  return (
    <div>
      <Hero />
      <Category />
      <LatestIssues issues={issues} />
      <RecentSolved issues={issues} />
    </div>
  );
}
