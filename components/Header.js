"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';

const Header = () => {
    const { user, logout } = useAuth();
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        if (user) {
            setIsAdmin(user.isAdmin);
        }
    }, [user]);

    return (
        <header className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="text-xl font-bold">Issue Reporting System</Link>
                <nav>
                    <ul className="flex space-x-4">
                        {user ? (
                            <>
                                <li>
                                    <Link href="/my-issues">My Issues</Link>
                                </li>
                                <li>
                                    <Link href="/create-issue">Create Issue</Link>
                                </li>
                                {isAdmin && (
                                    <li>
                                        <Link href="/admin/issues">Admin Issues</Link>
                                    </li>
                                )}
                                <li>
                                    <button onClick={logout} className="text-red-500">Logout</button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    <Link href="/login">Login</Link>
                                </li>
                                <li>
                                    <Link href="/register">Register</Link>
                                </li>
                            </>
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;