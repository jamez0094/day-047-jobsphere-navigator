import React, { useState, useEffect } from 'react';

const statusOptions = ['Applied', 'Interviewing', 'Offer', 'Rejected', 'Hold', 'Declined'];

function JobForm({ onSubmit, initialData = null, onCancel }) {
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('');
  const [dateApplied, setDateApplied] = useState('');
  const [status, setStatus] = useState(statusOptions[0]);
  const [jobLink, setJobLink] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialData) {
      setCompany(initialData.company);
      setPosition(initialData.position);
      setDateApplied(initialData.dateApplied);
      setStatus(initialData.status);
      setJobLink(initialData.jobLink || '');
      setNotes(initialData.notes || '');
    } else {
      // Reset form when initialData is null (adding a new job)
      setCompany('');
      setPosition('');
      setDateApplied('');
      setStatus(statusOptions[0]);
      setJobLink('');
      setNotes('');
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company || !position || !dateApplied || !status) {
      alert('Please fill in all required fields (Company, Position, Date Applied, Status).');
      return;
    }
    onSubmit({
      id: initialData ? initialData.id : null,
      company,
      position,
      dateApplied,
      status,
      jobLink,
      notes,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="company" className="block text-sm font-medium text-gray-700">Company <span className="text-red-500">*</span></label>
        <input
          type="text"
          id="company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
          className="mt-1"
        />
      </div>
      <div>
        <label htmlFor="position" className="block text-sm font-medium text-gray-700">Position <span className="text-red-500">*</span></label>
        <input
          type="text"
          id="position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          required
          className="mt-1"
        />
      </div>
      <div>
        <label htmlFor="dateApplied" className="block text-sm font-medium text-gray-700">Date Applied <span className="text-red-500">*</span></label>
        <input
          type="date"
          id="dateApplied"
          value={dateApplied}
          onChange={(e) => setDateApplied(e.target.value)}
          required
          className="mt-1"
        />
      </div>
      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status <span className="text-red-500">*</span></label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          required
          className="mt-1"
        >
          {statusOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="jobLink" className="block text-sm font-medium text-gray-700">Job Link</label>
        <input
          type="text"
          id="jobLink"
          value={jobLink}
          onChange={(e) => setJobLink(e.target.value)}
          className="mt-1"
        />
      </div>
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Notes</label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows="3"
          className="mt-1"
        ></textarea>
      </div>
      <div className="flex justify-end space-x-2">
        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 text-gray-800 hover:bg-gray-400"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          {initialData ? 'Update Application' : 'Add Application'}
        </button>
      </div>
    </form>
  );
}

export default JobForm;
