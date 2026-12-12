import { useEffect, useState } from 'react';

const API = import.meta.env.VITE_API_URL;

export default function useApi(path) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({});
  const key = `${path}#${attempt}`;

  useEffect(() => {
    const controller = new AbortController();
    const token = localStorage.getItem('token');
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    fetch(`${API}${path}`, { signal: controller.signal, headers })
      .then((res) => {
        if (!res.ok) throw Object.assign(new Error('Request failed'), { status: res.status });
        return res.json();
      })
      .then((data) => setResult({ key, data }))
      .catch((error) => {
        if (error.name !== 'AbortError') setResult({ key, error });
      });
    return () => controller.abort(); // drop stale responses
  }, [path, key]);

  const loading = result.key !== key;
  return {
    loading,
    data: loading ? undefined : result.data,
    error: loading ? undefined : result.error,
    retry: () => setAttempt((n) => n + 1),
  };
}
