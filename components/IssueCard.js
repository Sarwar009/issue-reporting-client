import React from 'react';
import StatusBadge from './StatusBadge';
import useAuth from '../hooks/useAuth';

const IssueCard = ({ issue }) => {
    const { user } = useAuth();
    console.log(issue);
    
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
  {(Array.isArray(issue) ? issue : [issue]).map((iss, index) => (
    <div
      key={index}
      className="w-full max-w-full bg-white border rounded-xl p-5
                 shadow-sm hover:shadow-lg transition-all duration-300"
    >
      {/* Status */}
      <div className="flex justify-end mb-2">
        <StatusBadge status={iss.status} />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        {iss.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4">
        {iss.description}
      </p>

      <div className="border-t pt-3 text-sm text-gray-500 space-y-1">
        <p>
          <span className="font-medium">Name:</span> {user?.name}
        </p>
        <p>
          <span className="font-medium">Email:</span> {user?.email}
        </p>
      </div>

      <p className="text-xs text-gray-400 mt-3">
        📅 {new Date(iss.createdAt).toLocaleDateString()}
      </p>
    </div>
  ))}
</div>

    );
};

export default IssueCard;