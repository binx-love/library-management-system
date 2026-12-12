import { Navigate, useLocation } from 'react-router-dom';
import { useToken } from '../auth';

export default function ProtectedRoute({ children }) {
  const token = useToken();
  const location = useLocation();
  if (!token) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}
