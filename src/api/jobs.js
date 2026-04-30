import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/jobs'; // Ensure this matches your backend port

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getAllJobs = async () => {
  try {
    const response = await apiClient.get('/');
    return response.data;
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw error;
  }
};

export const getJobById = async (id) => {
  try {
    const response = await apiClient.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching job with ID ${id}:`, error);
    throw error;
  }
};

export const addJob = async (jobData) => {
  try {
    const response = await apiClient.post('/', jobData);
    return response.data;
  } catch (error) {
    console.error('Error adding job:', error);
    throw error;
  }
};

export const updateJob = async (id, jobData) => {
  try {
    const response = await apiClient.put(`/${id}`, jobData);
    return response.data;
  } catch (error) {
    console.error(`Error updating job with ID ${id}:`, error);
    throw error;
  }
};

export const deleteJob = async (id) => {
  try {
    await apiClient.delete(`/${id}`);
    return { message: 'Job deleted successfully' };
  } catch (error) {
    console.error(`Error deleting job with ID ${id}:`, error);
    throw error;
  }
};
