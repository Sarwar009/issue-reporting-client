import React from 'react';
import IssueCard from './IssueCard';

const RecentSolved = (issues) => {
    const data = issues.issues.filter(issue => issue.status === 'solved');

    console.log(data, 'recent solved issues');
    const noIsssue = () => {
        if (data.length === 0) {
        return (
            <h1 className='text-center items-center'>No Solved Issues Found</h1>
        )
    }
    }
  return (
    <div className="container mx-auto">
      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-black mb-10">
        Solved Issues
      </h1>
      {noIsssue()}
      <IssueCard issue={data} />
    </div>
  );
};

export default RecentSolved;
