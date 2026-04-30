import React from 'react';
import JobCard from './JobCard';

function JobList({ jobs, onEdit, onDelete }) {
  if (!jobs || jobs.length === 0) {
    return <p className="text-center text-gray-500">No applications match your criteria.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default JobList;
