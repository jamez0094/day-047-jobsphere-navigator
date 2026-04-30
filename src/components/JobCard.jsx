import React from 'react';

const statusColors = {
  Applied: 'bg-blue-100 text-blue-800',
  Interviewing: 'bg-yellow-100 text-yellow-800',
  Offer: 'bg-green-100 text-green-800',
  Rejected: 'bg-red-100 text-red-800',
  Hold: 'bg-purple-100 text-purple-800',
  Declined: 'bg-gray-100 text-gray-800'
};

function JobCard({ job, onEdit, onDelete }) {
  const statusClass = statusColors[job.status] || 'bg-gray-200 text-gray-800';

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{job.position}</h3>
          <p className="text-md text-gray-600">{job.company}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClass}`}>
          {job.status}
        </span>
      </div>
      <p className="text-sm text-gray-500 mb-2">Applied: {job.dateApplied}</p>
      {job.jobLink && (
        <p className="text-sm text-blue-500 hover:underline mb-2">
          <a href={job.jobLink} target="_blank" rel="noopener noreferrer">View Job Posting</a>
        </p>
      )}
      {job.notes && (
        <p className="text-sm text-gray-700 italic mb-4">Notes: {job.notes}</p>
      )}
      <div className="flex justify-end space-x-2">
        <button
          onClick={() => onEdit(job)}
          className="bg-indigo-500 text-white hover:bg-indigo-600 text-sm py-1 px-3"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(job.id)}
          className="bg-red-500 text-white hover:bg-red-600 text-sm py-1 px-3"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default JobCard;
