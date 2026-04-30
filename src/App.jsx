import React, { useState, useEffect } from 'react';
import JobForm from './components/JobForm';
import JobList from './components/JobList';
import FilterControls from './components/FilterControls';
import * as jobsAPI from './api/jobs';

function App() {
  const [jobs, setJobs] = useState([]);
  const [editingJob, setEditingJob] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await jobsAPI.getAllJobs();
      setJobs(data);
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
      setError("Failed to load job applications. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddOrUpdateJob = async (job) => {
    try {
      if (job.id) {
        await jobsAPI.updateJob(job.id, job);
      } else {
        await jobsAPI.addJob(job);
      }
      setEditingJob(null);
      fetchJobs(); // Re-fetch to update the list
    } catch (err) {
      console.error("Failed to save job:", err);
      setError("Failed to save job application. Make sure all fields are valid.");
    }
  };

  const handleDeleteJob = async (id) => {
    try {
      await jobsAPI.deleteJob(id);
      fetchJobs();
    } catch (err) {
      console.error("Failed to delete job:", err);
      setError("Failed to delete job application.");
    }
  };

  const handleEditJob = (job) => {
    setEditingJob(job);
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearchTerm = job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              job.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || job.status === filterStatus;
    return matchesSearchTerm && matchesStatus;
  });

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">JobSphere Navigator</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">{editingJob ? 'Edit Application' : 'Add New Application'}</h2>
          <JobForm
            onSubmit={handleAddOrUpdateJob}
            initialData={editingJob}
            onCancel={() => setEditingJob(null)}
          />
        </div>
        <div className="md:col-span-2">
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-2xl font-semibold mb-4 text-blue-600">Your Applications</h2>
            <FilterControls
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
            />
          </div>

          {loading && <p className="text-center text-gray-600">Loading applications...</p>}
          {error && <p className="text-center text-red-500 font-medium">Error: {error}</p>}
          {!loading && !error && (
            <JobList
              jobs={filteredJobs}
              onEdit={handleEditJob}
              onDelete={handleDeleteJob}
            />
          )}
          {!loading && !error && filteredJobs.length === 0 && (
            <p className="text-center text-gray-600">No job applications found. Start by adding one!</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
