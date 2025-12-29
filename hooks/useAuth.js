"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import { decodeToken } from '../utils/jwt';

export default function useAuth() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const url = process.env.NEXT_PUBLIC_API_URL;

    useEffect(() => {
  const loadUser = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const decoded = decodeToken(token);

      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser({
        ...res.data, 
        token,
      });
    } catch (err) {
      console.error("Auth error:", err);
      localStorage.removeItem("token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  loadUser();
}, []);


    const login = async (email, password) => {
        try {
            const response = await axios.post('/auth/login', { email, password });
            const { token } = response.data;
            localStorage.setItem('token', token);
            const decoded = decodeToken(token);
            setUser({ id: decoded.id, isAdmin: decoded.isAdmin, token });
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    const register = async (name, email, password) => {
        try {
            await axios.post('/auth/register', { name, email, password });
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    const isAdmin = () => {
        return user?.isAdmin === true;
    };

    const isLoggedIn = () => {
        return !!user;
    };

    return {
        user,
        loading,
        error,
        login,
        register,
        logout,
        isAdmin,
        isLoggedIn,
        url,
    };
}
