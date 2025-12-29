import React from 'react';
import StatusBadge from './StatusBadge';
import useAuth from '../hooks/useAuth';

const IssueCard = ({ issue }) => {
    const { user } = useAuth();
    return (
        <div className='flex gap-4 flex-row-1 md:flex-rows-4 justify-between '>
            {
                (Array.isArray(issue) ? issue : [issue]).map((iss) => (
            <div key={iss._id} className="border rounded-lg p-4 shadow-md mb-4 relative w-full h-48">
            <p className="absolute top-2 right-2"><StatusBadge status={iss.status} /></p>
                <h3 className="text-lg font-semibold">{iss.title}</h3>
                <p className="text-gray-700">{iss.description}</p>
                <p>Name: {user?.name}</p>
                <p>Email: {user?.email}</p>
                
            </div>
        ))
            }
        </div>
    );
};

export default IssueCard;