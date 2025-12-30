import React from 'react';
import IssueCard from './IssueCard';

const LatestIssues = (issues) => {
    console.log(issues.issues);
    
    const latestData = issues.issues.sort((a, b)=> new Date(b.date) - new Date(a.date)).slice(0,8);
    return (
        <div className='container mx-auto'>
            <h1 className="text-3xl md:text-4xl font-extrabold text-center text-black mb-10">
        Latest Issues
      </h1>
            <IssueCard issue={latestData}/>
        </div>
    );
}

export default LatestIssues;
