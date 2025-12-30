

import React from 'react';

const StatusBadge = ({ status }) => {
  let badgeClass = '';

  switch (status) {
    case 'open':
      badgeClass = 'bg-blue-500 text-white';
      break;
    case 'in progress':
      badgeClass = 'bg-yellow-500 text-white';
      break;
    case 'resolved':
      badgeClass = 'bg-green-500 text-white';
      break;
    default:
      badgeClass = 'bg-gray-500 text-white';
  }

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${badgeClass}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default StatusBadge;