import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';

const API_URL = "http://localhost:8000";

export const useApi = (endpoint, dependencies = []) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}${endpoint}`);
      setData(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error(`Error fetching ${endpoint}:`, err);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();
    
    // Auto-refresh mỗi 5 giây để real-time sync
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [endpoint, fetchData, dependencies]);

  return { data, loading, error, refetch: fetchData };
};

// Hook cho POST/PUT requests
export const useMutate = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const mutate = useCallback(async (method, endpoint, payload) => {
    try {
      setLoading(true);
      setError(null);
      
      const config = { method, url: `${API_URL}${endpoint}`, data: payload };
      const response = await axios(config);
      
      return response.data;
    } catch (err) {
      const errorMsg = err.response?.data?.detail || err.message;
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { mutate, loading, error };
};
