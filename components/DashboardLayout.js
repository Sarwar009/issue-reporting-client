import React from 'react';

const DashboardLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <h1 className="text-2xl font-bold">Issue Reporting System</h1>
                </div>
            </header>
            <main className="max-w-7xl mx-auto px-4 py-6">
                {children}
            </main>
            <footer className="bg-white shadow mt-6">
                <div className="max-w-7xl mx-auto px-4 py-4 text-center">
                    <p className="text-sm text-gray-600">© {new Date().getFullYear()} Issue Reporting System</p>
                </div>
            </footer>
        </div>
    );
};

export default DashboardLayout;